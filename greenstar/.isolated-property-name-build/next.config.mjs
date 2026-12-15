import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverOutput = process.env.NEXT_OUTPUT_MODE === 'server';

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  // Hostinger public_html needs a static export; opt into a server build for Node hosting.
  ...(serverOutput ? {} : { output: 'export', trailingSlash: true }),
  // lets every *.module.scss do:  @use 'variables' as *;  @use 'mixins' as *;
  sassOptions: {
    includePaths: [path.join(__dirname, 'src', 'styles')],
  },
};

export default nextConfig;
