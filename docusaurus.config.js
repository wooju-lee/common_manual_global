// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'IIC BO : User Manual',
  tagline: 'Common Manual Documentation',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://common-manual.vercel.app',
  baseUrl: '/',

  organizationName: 'wooju-lee',
  projectName: 'common_manual',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko', 'en', 'ja'],
    localeConfigs: {
      ko: { label: 'Korean', htmlLang: 'ko' },
      en: { label: 'English', htmlLang: 'en' },
      // JP only: IPOS docs are translated, other docs fall back to Korean
      ja: { label: '日本語', htmlLang: 'ja' },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/wooju-lee/common_manual/tree/main/',
          async sidebarItemsGenerator({defaultSidebarItemsGenerator, docs, ...args}) {
            const items = await defaultSidebarItemsGenerator({docs, ...args});
            // Inject frontmatter.countries into customProps for client-side filtering
            function enrichItems(sidebarItems) {
              const enriched = sidebarItems.map((item) => {
                if (item.type === 'doc') {
                  const doc = docs.find((d) => d.id === item.id);
                  if (doc?.frontMatter?.countries) {
                    return {
                      ...item,
                      customProps: {
                        ...item.customProps,
                        countries: doc.frontMatter.countries,
                      },
                    };
                  }
                }
                if (item.type === 'category' && item.items) {
                  return {...item, items: enrichItems(item.items)};
                }
                return item;
              });
              // Docusaurus navbar links to the sidebar's first doc, so keep a non-stub item
              // (US original or category) first; country docs (-au, -ca, -kr, -jp) otherwise keep
              // their sidebar_position order
              const isStub = (it) => it.type === 'doc' && /-(au|ca|kr|jp)$/.test(it.id);
              const first = enriched.findIndex((it) => !isStub(it));
              if (first > 0) enriched.unshift(...enriched.splice(first, 1));
              return enriched;
            }
            return enrichItems(items);
          },
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/wooju-lee/common_manual/tree/main/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: ['docusaurus-plugin-image-zoom'],

  clientModules: ['./src/clientModules/countryFromUrl.js'],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/social-card.jpg',
      docs: {
        sidebar: {
          hideable: true,
        },
      },
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'IIC BO : User Manual',
        logo: {
          alt: 'IIC BO Logo',
          src: 'img/logo-transparent.png',
          srcDark: 'img/logo-transparent-dark.png',
          width: 28,
          height: 28,
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'commonSidebar',
            position: 'left',
            label: 'Common',
            className: 'navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'iposSidebar',
            position: 'left',
            label: 'IPOS',
            className: 'navbar-only-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'posSidebar',
            position: 'left',
            label: 'POS',
            className: 'navbar-tbd navbar-pos navbar-hide-kr navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'inventorySidebar',
            position: 'left',
            label: 'Inventory',
            className: 'navbar-hide-kr navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'salesSidebar',
            position: 'left',
            label: 'Sales',
            className: 'navbar-hide-kr navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'orderSidebar',
            position: 'left',
            label: 'Order',
            className: 'navbar-hide-kr navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'lmsSidebar',
            position: 'left',
            label: 'LMS',
            className: 'navbar-lms navbar-hide-kr navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'reportSidebar',
            position: 'left',
            label: 'Report',
            className: 'navbar-tbd navbar-report navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'storeManagementSidebar',
            position: 'left',
            label: 'Store Management',
            className: 'navbar-tbd navbar-store-mgmt navbar-hide-jp',
          },
          {
            type: 'docSidebar',
            sidebarId: 'systemSettingSidebar',
            position: 'left',
            label: 'System Setting',
            className: 'navbar-tbd navbar-system-setting navbar-hide-au navbar-hide-kr navbar-hide-jp',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: 'Copyright © 2026 IIC_PM Wooju. All rights reserved.',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
      zoom: {
        selector: '.markdown img',
        background: {
          light: 'rgba(255, 255, 255, 0.9)',
          dark: 'rgba(0, 0, 0, 0.9)',
        },
      },
    }),
};

export default config;
