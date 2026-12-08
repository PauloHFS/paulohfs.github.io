import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const config: Config = {
  title: 'Paulo Hernane',
  tagline: 'AI Engineer',
  favicon: 'img/favicon.ico',

  url: 'https://paulohfs.github.io',
  baseUrl: '/',

  organizationName: 'PauloHFS',
  projectName: 'paulohfs.github.io',

  trailingSlash: false,

  stylesheets: [
    {
      href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
      type: 'text/css',
    },
  ],

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt-BR'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
      'pt-BR': {
        label: 'Português (BR)',
        direction: 'ltr',
        htmlLang: 'pt-BR',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          path: 'my-brain',
          routeBasePath: 'my-brain',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: {
          showReadingTime: true,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'pt'],
        docsRouteBasePath: 'my-brain',
        docsDir: 'my-brain',
        indexBlog: true,
        indexPages: true,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-img.jpg',
    metadata: [
      {
        name: 'keywords',
        content:
          'Paulo Hernane, AI Engineer, LLMs, RAG, Data Engineering, Python, Ollama, Homelab, Digital Garden',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Paulo Hernane',
      items: [
        { to: '/about-me', label: 'About', position: 'left' },
        { to: '/projects', label: 'Projects', position: 'left' },
        {
          type: 'docSidebar',
          sidebarId: 'myBrainSidebar',
          position: 'left',
          label: 'My Brain',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/PauloHFS',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Explore',
          items: [
            { label: 'About', to: '/about-me' },
            { label: 'Projects', to: '/projects' },
            { label: 'My Brain', to: '/my-brain/what-i-am-learning' },
            { label: 'Blog', to: '/blog' },
          ],
        },
        {
          title: 'Connect',
          items: [
            { label: 'GitHub', href: 'https://github.com/PauloHFS' },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/paulohernane/',
            },
            { label: 'X (Twitter)', href: 'https://x.com/paulo_hfs' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Paulo Hernane Fontes e Silva.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        'bash',
        'c',
        'csharp',
        'docker',
        'gdscript',
        'makefile',
        'php',
        'sql',
        'yaml',
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
