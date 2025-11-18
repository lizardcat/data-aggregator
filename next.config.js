/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['avatars.githubusercontent.com', 'i.scdn.co', 'pbs.twimg.com'],
  },
}

module.exports = nextConfig
