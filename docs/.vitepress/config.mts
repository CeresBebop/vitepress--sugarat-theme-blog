import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'
import { blogTheme } from './blog-theme'

const baseUrl = 'https://blog.example.com'
// Cloudflare Pages 绑定自定义域名，站点在根路径。
// 若改部署到 GitHub Pages 项目页，把 base 改为 '/vitepress-sugarat-theme-blog/' 即可。
const base = '/'

export default defineConfig({
  extends: blogTheme,
  base,
  lang: 'zh-CN',
  title: "Ceres's Notes",
  description: 'Ceres 的个人技术博客，记录前端、工具与思考。',
  lastUpdated: true,
  cleanUrls: true,

  // 代码块：行号 + 一键复制（VitePress 原生），亮/暗模式分别使用 Shiki 内置主题
  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' },
  },

  // 基础 OpenGraph / Meta；页面级 og:title 可由各文章 frontmatter 覆盖
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: "Ceres's Notes" }],
    ['meta', { property: 'og:title', content: "Ceres's Notes" }],
    ['meta', { property: 'og:description', content: 'Ceres 的个人技术博客，记录前端、工具与思考。' }],
    ['meta', { property: 'og:url', content: baseUrl }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],

  themeConfig: {
    outline: { level: [2, 3], label: '目录' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '相关文章',
    lastUpdatedText: '上次更新于',
    docFooter: { prev: '上一篇', next: '下一篇' },
    nav: [
      { text: '首页', link: '/' },
      { text: '归档', link: '/archives/' },
      { text: '分类 / 标签', link: '/tags/' },
      { text: '关于', link: '/about/' },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/CeresBebop' },
    ],
    // 数学公式 / Mermaid：主题默认关闭以保持轻量。
    // 如需启用：在 blog-theme.ts 的 getThemeConfig 中加 `mermaid: true`；
    // KaTeX 则运行 `pnpm add -D vitepress-plugin-katex` 并按其文档注册（本模板不引入，避免多余依赖）。
  },

  // 轻量 sitemap：VitePress 1.6 没有内置 sitemap 插件，直接在 buildEnd 生成，零额外依赖
  buildEnd: async (siteConfig) => {
    const paths = siteConfig.pages
      .map((page) =>
        page
          .replace(/\.(html|md)$/, '')
          .replace(/\/index$/, '')
          .replace(/^index$/, ''),
      )
      .filter((path) => path !== '404')
    const urls = paths
      .map(
        (path) =>
          `  <url><loc>${baseUrl}/${path}</loc><changefreq>weekly</changefreq><priority>${path ? '0.8' : '1.0'}</priority></url>`,
      )
      .join('\n')
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    writeFileSync(resolve(siteConfig.outDir, 'sitemap.xml'), xml, 'utf-8')
  },
})
