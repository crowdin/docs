import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import starlightLinksValidator from 'starlight-links-validator';
import starlightHeadingBadges from 'starlight-heading-badges';
import starlightLlmsTxt from 'starlight-llms-txt';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import { remarkHeadingId } from 'remark-custom-heading-id';
import remarkLocalizeLinks from './src/plugins/remark-localize-links.ts';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

import crowdinSidebar from './src/content/sidebars/crowdin.ts';
import enterpriseSidebar from './src/content/sidebars/enterprise.ts';
import developerSidebar from './src/content/sidebars/developer.ts';
import { starlightLocales } from './src/utils/i18n.ts';

import customConsentScript from './src/scripts/custom-consent-mode.js?raw';
import postHogScript from './src/scripts/posthog.js?raw';
import gtmScript from './src/scripts/gtm.js?raw';

let site;

if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
} else if (process.env.VERCEL_URL) {
  site = `https://${process.env.VERCEL_URL}`;
} else {
  site = 'https://support.crowdin.com';
}

// https://astro.build/config
const config = defineConfig({
  site: site,
  // 'ignore' works around an Astro 7 bug where 'always' breaks starlight-llms-txt's
  // extensioned `/_llms-txt/[slug].txt` route. Output is unchanged: the 'directory' build
  // format and Vercel (`trailingSlash: true`) keep URLs trailing-slashed regardless.
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: 'Crowdin Docs',
      defaultLocale: 'root',
      locales: starlightLocales,
      // The heading text links to its section (rehype-autolink-headings below), so Starlight's link after it is off.
      markdown: { headingLinks: false },
      head: [
        // Custom consent mode https://www.cookieyes.com/documentation/implementing-google-consent-mode-using-cookieyes/
        {
          tag: 'script',
          content: customConsentScript,
        },
        // PostHog
        {
          tag: 'script',
          content: process.env.VERCEL_ENV === 'production'
            ? postHogScript.replace('<POSTHOG_CLIENT_API_HOST>', process.env.POSTHOG_CLIENT_API_HOST).replace('<POSTHOG_PROJECT_API_KEY>', process.env.POSTHOG_PROJECT_API_KEY)
            : undefined,
        },
        // Google Tag Manager
        {
          tag: 'script',
          attrs: {
            src: process.env.GA_ID
              ? `https://gtm-sst.crowdin.com/gtm.js?id=${process.env.GA_ID}`
              : undefined,
            defer: true,
          },
        },
        {
          tag: 'script',
          content: process.env.GA_ID
            ? gtmScript.replace('<GTM-ID>', process.env.GA_ID)
            : undefined,
        },
        // CookieYes
        {
          tag: 'script',
          attrs: {
            id: 'cookieyes',
            src: process.env.COOKIEYES_ID
              ? `https://cdn-cookieyes.com/client_data/${process.env.COOKIEYES_ID}/script.js`
              : undefined,
            defer: true,
          }
        },
        // Add ICO favicon fallback for Safari.
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            href: '/favicon.ico',
            sizes: '32x32',
          },
        },
      ],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
      components: {
        Head: './src/components/Head.astro',
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
        Hero: './src/components/Hero.astro',
        Search: './src/components/Search.astro',
        SocialIcons: './src/components/HeaderSocialIcons.astro',
        EditLink: './src/components/EditLink.astro',
        FallbackContentNotice: './src/components/FallbackContentNotice.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        // The theme and language selects, and on small screens the social links, are in the page footer only
        // (Footer.astro renders Starlight's own selects), so the header and the mobile menu render none of them.
        ThemeSelect: './src/components/Empty.astro',
        LanguageSelect: './src/components/Empty.astro',
        MobileMenuFooter: './src/components/Empty.astro',
      },
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/manrope',
        './src/style/global.css',
        './src/style/using-logo.scss',
      ],
      pagination: false,
      editLink: {
        baseUrl: 'https://github.com/crowdin/docs/edit/main',
      },
      plugins: [
        starlightSidebarTopics(
          [
            {
              label: 'hero.crowdinHelp',
              id: 'crowdin',
              link: '/introduction/',
              icon: 'open-book',
              items: [...crowdinSidebar],
            },
            {
              label: 'hero.enterpriseHelp',
              id: 'enterprise',
              link: '/enterprise/introduction/',
              icon: 'information',
              items: [...enterpriseSidebar],
            },
            {
              label: 'hero.developerPortal',
              id: 'developer',
              link: '/developer/crowdin-apps-about/',
              icon: 'puzzle',
              items: [...developerSidebar],
            },
          ],
          {
            exclude: [
              '/ai-fine-tuning',
              '/enterprise/ai-fine-tuning',
              '/*/ai-fine-tuning',
              '/*/enterprise/ai-fine-tuning',
            ],
          },
        ),
        starlightLinksValidator({
          errorOnFallbackPages: false,
          errorOnInvalidHashes: false,
          exclude: [
            '/developer/api/v2/**',
            '/developer/api/v2/string-based/**',
            '/developer/enterprise/api/v2/**',
            '/developer/enterprise/api/v2/string-based/**',
            '/*/developer/api/v2/**',
            '/*/developer/api/v2/string-based/**',
            '/*/developer/enterprise/api/v2/**',
            '/*/developer/enterprise/api/v2/string-based/**',
            '/*/introduction/**',
            '/*/enterprise/introduction/**',
            '/*/developer/crowdin-apps-about/**',
          ],
        }),
        starlightHeadingBadges(),
        // https://delucis.github.io/starlight-llms-txt/
        starlightLlmsTxt({
          description: 'Knowledge base for Crowdin users. It contains information about Crowdin features, Crowdin Enterprise, and the Developer Portal.',
          customSets: [
            {
              label: 'Crowdin Help',
              description: 'Crowdin.com documentation',
              paths: ['**', '!enterprise/**', '!developer/**'],
            },
            {
              label: 'Crowdin Enterprise',
              description: 'Crowdin Enterprise documentation',
              paths: ['enterprise/**'],
            },
            {
              label: 'Developer Portal',
              description: 'Developer Portal documentation',
              paths: ['developer/**'],
            },
            {
              label: 'API',
              description: `Crowdin API and Crowdin Enterprise API specs
- [Crowdin API (file-based)](${site}/_llms-txt/api/crowdin/file-based.txt): index and per-route files.
- [Crowdin API (string-based)](${site}/_llms-txt/api/crowdin/string-based.txt): index and per-route files.
- [Crowdin Enterprise API (file-based)](${site}/_llms-txt/api/enterprise/file-based.txt): index and per-route files.
- [Crowdin Enterprise API (string-based)](${site}/_llms-txt/api/enterprise/string-based.txt): index and per-route files.`,
              paths: [],
            },
          ],
          exclude: ['ai-fine-tuning', 'enterprise/ai-fine-tuning'],
        }),
      ],
      social: [
        { icon: 'x.com', label: 'X (Twitter)', href: 'https://x.com/crowdin' },
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/crowdin' },
        { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/@crowdin-localization' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/crowdin' },
      ]
    }),
    // https://docs.astro.build/en/guides/integrations-guide/sitemap/#configuration
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
        },
      },
      filter: (page) =>
        page !== `${site}/iframe/privacy-policy/` &&
        page !== `${site}/iframe/terms/`,
    }),
    icon({
      include: {
        mdi: ['*'],
        heroicons: ['arrows-up-down-solid'],
        'material-symbols': [
          'open-in-new',
          'table-rows-outline',
          'table-chart',
          'terminal',
          'format-ink-highlighter',
          'file-copy',
          'cleaning-services',
          'create-new-folder-sharp',
          'folder-data-sharp',
          'drag-indicator',
          'dock-to-right',
          'encrypted',
          'warning',
          'groups',
          'reply',
          'payments',
          'square-outline-rounded',
          'undo',
          'split-scene-left-outline',
          'download',
          'done-all',
          'select-window-2-outline'
        ],
        garden: [
          'puzzle-piece-fill-12'
        ],
      }
    })
  ],
  markdown: {
    remarkPlugins: [
      remarkHeadingId, // Support custom heading IDs.
      remarkLocalizeLinks, // Locale-prefix internal links in translated content.
    ],
    rehypePlugins: [
      rehypeHeadingIds,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'wrap', // Wrap the heading text in a link.
        },
      ],
      [
        rehypeExternalLinks,
        {
          target: '_blank', // Open external links in a new tab.
          rel: 'follow',
        }
      ]
    ],
  },
  vite: {
    plugins: [
      tailwindcss(),
      viteStaticCopy({
        targets: [
          {
            src: 'src/scripts',
            dest: ''
          },
          {
            src: 'node_modules/redoc/bundles/redoc.standalone.js',
            dest: ''
          },
          {
            src: 'src/assets/api',
            dest: ''
          }
        ]
      })
    ]
  }
});

export default config;
