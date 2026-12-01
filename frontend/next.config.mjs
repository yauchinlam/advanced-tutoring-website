import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

export default function config(phase) {
  return {
    output: 'export',
    // Keep repository instructions unchanged by development tooling.
    agentRules: false,
    trailingSlash: false,
    experimental: { globalNotFound: true },
    images: { unoptimized: true },
    ...(phase === PHASE_DEVELOPMENT_SERVER
      ? {
          async rewrites() {
            const pages = ['index', 'about', 'rates-faq', 'support', 'book'];
            return [
              ...pages.map((page) => ({
                source: `/${page}.html`,
                destination: page === 'index' ? '/' : `/${page}`,
              })),
              ...pages.map((page) => ({
                source: `/es/${page}.html`,
                destination: `/es/${page}`,
              })),
              { source: '/es', destination: '/es/index' },
            ];
          },
        }
      : {}),
  };
}
