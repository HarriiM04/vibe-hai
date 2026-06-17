import type { OpenNextConfig } from '@opennextjs/cloudflare';

const config: OpenNextConfig = {
  buildDir: '.open-next',
  experimental: {
    disableIncrementalStaticRevalidation: false,
    disableTagRevalidation: false,
  },
};

export default config;
