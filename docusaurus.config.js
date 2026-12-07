// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'qtmcoin',
  tagline: 'Post-Quantum · Hash-Based · Lattice-Free',
  favicon: 'img/favicon.svg',

  url: 'https://qtmcoin.github.io',
  baseUrl: '/docs-site/',

  organizationName: 'qtmcoin',
  projectName: 'docs-site',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/qtmcoin/docs-site/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'qtmcoin',
        logo: {
          alt: 'qtmcoin',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Documentation',
          },
          {
            href: 'https://qtmcoin.github.io/qtmcoin-explorer/',
            label: 'Explorer',
            position: 'left',
          },
          {
            type: 'html',
            position: 'right',
            value: '<span class="navbar-status"><span class="navbar-status-dot"></span><span class="navbar-status-text">Devnet Live</span></span>',
          },
          {
            href: 'https://www.qtmcoin.com',
            label: 'Website',
            position: 'right',
          },
          {
            href: 'https://github.com/qtmcoin/qtmcoin',
            label: 'GitHub',
            position: 'right',
          },
          {
            href: 'https://x.com/QTMCoin0x',
            label: 'Twitter',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              { label: 'Getting Started', to: '/docs/getting-started/build' },
              { label: 'Run a Node', to: '/docs/getting-started/run-a-node' },
              { label: 'Mining Guide', to: '/docs/getting-started/mining' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'GitHub', href: 'https://github.com/qtmcoin/qtmcoin' },
              { label: 'Twitter', href: 'https://x.com/QTMCoin0x' },
              { label: 'Issues', href: 'https://github.com/qtmcoin/qtmcoin/issues' },
            ],
          },
          {
            title: 'More',
            items: [
              { label: 'Website', href: 'https://www.qtmcoin.com' },
              { label: 'Block Explorer', href: 'https://qtmcoin.github.io/qtmcoin-explorer/' },
              { label: 'Contributing', to: '/docs/contributing' },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} qtmcoin · Hash-based · Lattice-free · Quantum-proof`,
      },
      prism: {
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['bash', 'rust', 'toml'],
      },
    }),
};

module.exports = config;
