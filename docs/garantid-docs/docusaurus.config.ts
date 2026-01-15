import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'GarantID Docs',
  tagline: 'Service Passport with IDRX escrow on Base',
  favicon: 'img/logo.png',
  future: {
    v4: true,
  },
  url: 'https://docs.garantid.local',
  baseUrl: '/',
  organizationName: 'GarantID',
  projectName: 'docs',
  onBrokenLinks: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GarantID',
      logo: {
        alt: 'GarantID',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/blog', label: 'Updates', position: 'left' },
        {
          href: 'https://github.com',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Build',
          items: [
            { label: 'Quickstart', to: '/docs/intro' },
            { label: 'Architecture', to: '/docs/architecture' },
          ],
        },
        {
          title: 'Deploy',
          items: [
            { label: 'Contracts', to: '/docs/contracts' },
            { label: 'Frontend', to: '/docs/frontend' },
          ],
        },
        {
          title: 'Social',
          items: [
            { label: 'Base', href: 'https://base.org' },
            { label: 'IDRX', href: 'https://idrx.co' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} GarantID. Built for Base Track.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
