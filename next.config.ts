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
    ];
  },
};

export default nextConfig;
