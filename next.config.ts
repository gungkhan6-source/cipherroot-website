import type { NextConfig } from "next";

/**
 * Conservative security headers.
 * Content-Security-Policy is intentionally left out until closer to
 * production, so third-party embeds are not broken during development.
 */
const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Products that are no longer listed: old links lead to the list page.
  async redirects() {
    return [
      { source: "/apps/novarec-voice", destination: "/apps", permanent: false },
      { source: "/games/inferno-pool", destination: "/games", permanent: false },
      { source: "/games/retro-pixel-football", destination: "/games", permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },

      // ZeroGol (public/play/zerogol): Unity files are stored brotli-compressed, so the
      // browser unpacks them itself. Their ?v= changes with every new build.
      ...[
        { file: "WebGL.data.unityweb", type: "application/octet-stream" },
        { file: "WebGL.framework.js.unityweb", type: "application/javascript" },
        { file: "WebGL.wasm.unityweb", type: "application/wasm" },
      ].map(({ file, type }) => ({
        source: `/play/zerogol/Build/${file}`,
        headers: [
          { key: "Content-Encoding", value: "br" },
          { key: "Content-Type", value: type },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      })),

      // MATFALL (public/play/matfall): frame files are named after their content.
      {
        source: "/play/matfall/f/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },

      // Woklume (public/play/woklume): Unity files are stored gzip-compressed, so the
      // browser unpacks them itself. Their ?v= changes with every new build.
      ...[
        { file: "WebGL.data.unityweb", type: "application/octet-stream" },
        { file: "WebGL.framework.js.unityweb", type: "application/javascript" },
        { file: "WebGL.wasm.unityweb", type: "application/wasm" },
      ].map(({ file, type }) => ({
        source: `/play/woklume/Build/${file}`,
        headers: [
          { key: "Content-Encoding", value: "gzip" },
          { key: "Content-Type", value: type },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      })),
    ];
  },
};

export default nextConfig;
