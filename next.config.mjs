/** @type {import('next').NextConfig} */
const isGhPages = process.env.DEPLOY_TARGET === 'gh-pages';
const ghBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '/kHOJ-2';

const nextConfig = {
  output: isGhPages ? 'export' : 'standalone',
  basePath: isGhPages ? ghBasePath : '',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
