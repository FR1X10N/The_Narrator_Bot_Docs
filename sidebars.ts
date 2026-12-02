import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guide: [
    'overview',
    'moderation',
    'feature-status',
    'changelog',
    { type: 'category', label: 'Terms and privacy', items: ['terms', 'privacy'] },
  ],
};

export default sidebars;
