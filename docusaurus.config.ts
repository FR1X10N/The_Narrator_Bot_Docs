import type { Config } from '@docusaurus/types';
import type { Options, ThemeConfig } from '@docusaurus/preset-classic';

const config: Config = {
  title: 'The Narrator',
  tagline: 'Discord moderation documentation',
  url: 'https://fr1x10n.github.io',
  baseUrl: '/The_Narrator_Bot_Docs/',
  organizationName: 'FR1X10N',
  projectName: 'The_Narrator_Bot_Docs',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', {
      docs: { sidebarPath: './sidebars.ts' },
      blog: false,
      theme: { customCss: './src/css/custom.css' },
    } satisfies Options],
  ],
  themeConfig: {
    colorMode: { defaultMode: 'dark', disableSwitch: true, respectPrefersColorScheme: false },
    navbar: {
      title: 'The Narrator',
      items: [
        { type: 'docSidebar', sidebarId: 'guide', label: 'Documentation', position: 'left' },
        { to: '/docs/changelog', label: 'Changelog', position: 'left' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        { label: 'Terms of Use', to: '/docs/terms' },
        { label: 'Privacy', to: '/docs/privacy' },
        { label: 'GitHub', href: 'https://github.com/FR1X10N/The_Narrator_Bot_Docs' },
      ],
      copyright: 'DreamInMadness',
    },
  } satisfies ThemeConfig,
};

export default config;
