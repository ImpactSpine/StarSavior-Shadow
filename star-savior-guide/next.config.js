/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  i18n: {
    locales: ['en', 'it'],
    defaultLocale: 'en',
    localeDetection: false
  }
}

module.exports = nextConfig
