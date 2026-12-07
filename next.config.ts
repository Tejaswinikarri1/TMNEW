import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy.
 * Next.js injects small inline bootstrap scripts, so script-src keeps
 * 'unsafe-inline'. Moving to nonces needs per-request rendering and is
 * listed as a later hardening step in docs/DEPLOYMENT.md.
 * Third parties are limited to Cloudflare Turnstile and Google Analytics.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 828, 1080, 1280, 1600],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
  /**
   * Old Google Sites paths. They only apply once the new domain serves the
   * old URLs. Paths that now exist on the new site (/about, /contact) are
   * intentionally not redirected.
   */
  async redirects() {
    return [
      { source: "/business-growth", destination: "/zambia/business-growth-solutions", permanent: true },
      { source: "/business-growth-strategy", destination: "/zambia/business-growth-strategy", permanent: true },
      { source: "/business-growth-strategy/growth-plan", destination: "/zambia/business-growth-strategy#growth-plans", permanent: true },
      { source: "/business-audit", destination: "/zambia/contact", permanent: true },
      { source: "/insight", destination: "/zambia/insights", permanent: true },
    ];
  },
};

export default nextConfig;
