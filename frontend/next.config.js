const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  // SWC configuration
  swcMinify: true,
  transpilePackages: ['@radix-ui/react-scroll-area'],
  compiler: {
    // Ensure SWC is used
    styledComponents: true, // Enable if you're using styled-components
  },
  // Enable webpack optimization
  webpack: (config, { dev, isServer }) => {
    // Production optimizations
    if (!dev) {
      // Split chunks optimization
      config.optimization.splitChunks = {
        chunks: 'all',
        minSize: 20000,
        maxSize: 244000,
        minChunks: 1,
        maxAsyncRequests: 30,
        maxInitialRequests: 30,
        cacheGroups: {
          defaultVendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
            reuseExistingChunk: true,
          },
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true,
          },
        },
      };
    }
    // Ensure proper module handling
    config.module = {
      ...config.module,
      exprContextCritical: false,
    };

    return config;
  },
};

// Wrap with bundle analyzer
const configWithBundleAnalyzer = withBundleAnalyzer(nextConfig);

module.exports = configWithBundleAnalyzer;
