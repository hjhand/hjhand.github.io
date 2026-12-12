import type { UserThemeConfig } from 'valaxy-theme-yun'
import { defineValaxyConfig } from 'valaxy'

// add icons what you will need
const safelist = [
  'i-ri-home-line',
  'i-ri-chat-3-line',
]

/**
 * User Config
 */
export default defineValaxyConfig<UserThemeConfig>({
  // site config see site.config.ts

  theme: 'yun',

  // Local read-only MCP stays off. Uncomment to enable it while running `pnpm dev`.
  // Production builds do not include the server.
  // https://valaxy.site/guide/work-with-ai#mcp
  // mcp: true,

  themeConfig: {
    // 主题主色：沉静的青蓝，呼应头像/水月意象；同时驱动导航、链接、高亮等派生色
    colors: {
      primary: '#0f766e',
    },

    banner: {
      enable: true,
      title: '花锵鱼的小站',
    },

    // 首页「一言」改为读取本地语录，不再请求 hitokoto
    say: {
      enable: true,
      api: '/say.json',
      hitokoto: {
        enable: false,
      },
    },

    pages: [
      {
        name: '友情链接',
        url: '/links/',
        icon: 'i-ri-link',
        color: 'dodgerblue',
      },
      {
        name: '留言板',
        url: '/message/',
        icon: 'i-ri-chat-3-line',
        color: 'mediumvioletred',
      },
    ],

    footer: {
      // since: 2026,
      // Theme default links this icon to a personal sponsor page. Point it at your site.
      icon: {
        url: 'https://hjhand.github.io/',
        title: '花锵鱼的博客',
      },
      beian: {
        enable: false,
        icp: '',
      },
    },
  },

  unocss: { safelist },
})
