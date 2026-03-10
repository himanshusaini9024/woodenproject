const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  productionBrowserSourceMaps: true,
  compress: true,
  trailingSlash: false,
  images: {
    unoptimized: true,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    formats: ['image/webp'],
    minimumCacheTTL: 432000,
    disableStaticImages: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.woodenstreet.de',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.woodenstreet.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.qrserver.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'wsnew2024.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'blog.woodenstreet.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ws-mycloset.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },
  experimental: {
    webVitalsAttribution: ['CLS', 'LCP'],
    scrollRestoration: true,
    amp: {
      skipValidation: true,
    },
  },
  async headers() {
    return [
      {
        source: '/json/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'Expires', value: '0' },
          { key: 'Surrogate-Control', value: 'no-store' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/best-seller-furniture',
        destination: '/sitemap',
        permanent: true,
      },
      {
        source: '/buying-guide',
        destination: '/blog/buying-guide',
        permanent: true,
      },
      // { source: '/custom-payment', destination: '/login', permanent: true },
      {
        source: '/customer-reviews',
        destination: '/customer-stories',
        permanent: true,
      },
      // { source: '/due-payment', destination: '/register', permanent: true },
      { source: '/fabric-options', destination: '/fabrics', permanent: true },
      {
        source: '/furniture-deal-of-the-day',
        destination: '/furniture-sale',
        permanent: true,
      },
      {
        source: '/get-in-touch',
        destination: '/offline-furniture-store',
        permanent: true,
      },
      {
        source: '/interior-design-studio',
        destination: '/design-services/partner-to-win/',
        permanent: true,
      },
      {
        source: '/jodhpur-furniture-exporters',
        destination: '/furniture-exporters',
        permanent: true,
      },
      {
        source: '/marketplace-feedback',
        destination: '/feedback/marketplace',
        permanent: true,
      },
      { source: '/ws-tales', destination: '/blog/ws-tales', permanent: true },
      {
        source: '/the-ws-tales',
        destination: '/blog/ws-tales',
        permanent: true,
      },
      {
        source: '/blog',
        destination: 'https://blog.woodenstreet.com/',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/robots.txt',
        destination: '/api/robots',
      },
      {
        source: '/:sitemap([a-z0-9-]+).xml',
        destination: '/api/sitemap/:sitemap.xml',
      },
    ];
  },
};

export default nextConfig;
