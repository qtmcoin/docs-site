/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/build',
        'getting-started/run-a-node',
        'getting-started/mining',
        'getting-started/wallet',
      ],
    },
    'tokenomics',
    'api-reference',
    'contributing',
  ],
};

module.exports = sidebars;
