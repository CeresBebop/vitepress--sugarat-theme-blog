/**
 * @sugarat/theme 主题配置
 * 基于实际安装的 0.5.x 类型定义（node_modules/@sugarat/theme/node.d.ts）编写
 * 文档：https://theme.sugarat.top
 */
import { getThemeConfig } from '@sugarat/theme/node'

const baseUrl = 'https://blog.example.com'

// Giscus 评论占位：填好下面 4 个字段，并把 ENABLE_COMMENT 改为 true 即可启用
const ENABLE_COMMENT = false

const blogTheme = getThemeConfig({
  // 主题色（内置：vp-default / vp-green / vp-yellow / vp-red / el-blue / el-yellow / el-green / el-red）
  themeColor: 'vp-green',

  // 文章默认作者
  author: 'Ceres',

  // frontmatter 日期解析时区（UTC+8）
  timeZone: 8,

  // 搜索：主题内置 Pagefind 离线全文搜索（默认开启），定制中文文案
  search: {
    btnPlaceholder: '搜索',
    placeholder: '搜索文章标题或内容',
    emptyText: '没有找到相关内容',
    loadingText: '搜索中...',
    heading: '共找到 {{searchResult}} 条结果',
    toSelect: '选择',
    toNavigate: '跳转',
    toClose: '关闭',
    searchBy: '搜索',
    displayDetailedList: '显示详细列表',
    resetSearch: '重置搜索',
    closeSearch: '关闭搜索',
    forceLanguage: 'zh',
  },

  // 首页博客信息卡片
  home: {
    name: "Ceres's Notes",
    motto: '记录前端、工具与思考',
    inspiring: [
      '保持好奇，持续记录。',
      '把复杂的问题，写成简单的答案。',
      '代码之外，还有生活。',
    ],
    inspiringTimeout: 4000,
    pageSize: 6,
    blogInfoCollapsible: true,
  },

  // 侧边栏热门文章
  hotArticle: {
    title: '🔥 热门文章',
    pageSize: 5,
  },

  // 文章侧边推荐
  recommend: {
    title: '相关文章',
    pageSize: 6,
    style: 'sidebar',
  },

  // 文章元信息
  article: {
    readingTime: true,
    readingTimePosition: 'top',
  },

  // 主题内置增强：回到顶部 / tabs / 任务列表 / 时间线
  backToTop: true,
  tabs: true,
  taskCheckbox: true,
  timeline: true,

  // 评论（Giscus 原生配置项，默认关闭，填写 repo/repoId/categoryId 后开启）
  comment: ENABLE_COMMENT
    ? {
        type: 'giscus',
        options: {
          repo: 'OWNER/REPO',
          repoId: 'YOUR_REPO_ID',
          category: 'General',
          categoryId: 'YOUR_CATEGORY_ID',
          lang: 'zh-CN',
          inputPosition: 'bottom',
        },
      }
    : false,

  // RSS 订阅（主题内置 vitepress-plugin-rss）
  RSS: {
    baseUrl,
    title: "Ceres's Notes",
    description: 'Ceres 的个人技术博客，记录前端、工具与思考。',
    language: 'zh-cn',
    copyright: 'Copyright © 2026 Ceres',
    favicon: `${baseUrl}/favicon.svg`,
    filename: 'feed.rss',
  },

  // 页脚
  footer: {
    copyright: 'MIT License | Ceres',
    // icpRecord: { name: '蜀ICP备xxxx号', link: 'https://beian.miit.gov.cn/' },
  },

  // 友链占位（在 docs/public/ 放入头像后可按需启用）
  friend: [],
})

export { blogTheme }
