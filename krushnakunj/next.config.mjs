/** Static export: `npm run build` writes a plain website into ./out that any host can serve. */
export default {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
};
