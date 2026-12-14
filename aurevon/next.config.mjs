import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export every route as a static site into ./out for Hostinger / static hosting.
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  // lets every *.module.scss do:  @use 'variables' as *;  @use 'mixins' as *;
  sassOptions: {
    includePaths: [path.join(__dirname, 'src', 'shared', 'styles', 'tokens')],
  },
};

export default nextConfig;
