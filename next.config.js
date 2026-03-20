/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
    domains: ['jhxl.cc', 'localhost'],
  },
  trailingSlash: false,
}

module.exports = nextConfig
