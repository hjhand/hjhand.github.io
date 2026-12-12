import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  // Production address used by the sitemap, RSS, and llms.txt.
  // Replace this placeholder before you publish.
  url: 'https://hjhand.github.io/',
  lang: 'zh-CN',
  timezone: 'Asia/Shanghai',
  title: '花锵鱼的博客',
  subtitle: '',
  author: {
    name: '花锵鱼',
    avatar: '/images/avatar.jpg',
    link: 'https://hjhand.github.io/',
  },
  description: '让我们摆脱大数据',

  // 站点级 SEO 默认值：页面有自身 ogImage/正文图时优先生效，这里作为兜底分享图
  seo: {
    ogImage: '/images/avatar.jpg',
    pagination: 'noindex',
  },
  social: [
    {
      name: 'RSS',
      link: '/atom.xml',
      icon: 'i-ri-rss-line',
      color: 'orange',
    },
    {
      name: 'GitHub',
      link: 'https://github.com/hjhand',
      icon: 'i-ri-github-line',
      color: '#6e5494',
    },
  ],

  // 站内本地搜索（MiniSearch），主题导航栏会出现搜索入口
  search: {
    enable: true,
    provider: 'local',
  },

  // 开启文章与页面评论区（实际评论系统由 components/YunComment.vue 提供）
  comment: {
    enable: true,
  },

  // Tip and sponsor QR codes are off. Uncomment and replace the example to enable them.
  sponsor: {
    enable: false,
    // title: 'Sponsor',
    // methods: [
    //   {
    //     name: 'Example',
    //     url: 'https://example.com/sponsor-qr.png',
    //     color: '#00A3EE',
    //     icon: 'i-ri-heart-line',
    //   },
    // ],
  },

  // `pnpm build` writes dist/llms.txt, dist/llms-full.txt, and post Markdown.
  // That publishes post Markdown with the site. Turn it off with `llms.enable: false`.
  llms: {
    enable: false,
  },
})
