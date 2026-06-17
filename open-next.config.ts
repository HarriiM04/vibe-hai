const config = {
  buildDir: '.open-next',
  experimental: {
    disableIncrementalStaticRevalidation: false,
    disableTagRevalidation: false,
  },
} as const;

export default config;
