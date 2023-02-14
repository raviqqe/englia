const { withSentryConfig } = require("@sentry/nextjs");
const withPwa = require("next-pwa")({ dest: "public" });

const headers = [
  {
    key: "access-control-allow-origin",
    value: "https://dictionary.code2d.org",
  },
  {
    key: "content-security-policy",
    // Critical domains:
    //
    // - dictionary-d4b4f.firebaseapp.com, apis.google.com: OAuth popup by Firebase
    // - *.googleapis.com: Firestore API
    value:
      "default-src 'self' dictionary-d4b4f.firebaseapp.com *.googleapis.com *.gstatic.com *.sentry.io assets.vercel.com vitals.vercel-insights.com vercel.live; script-src 'self' 'unsafe-inline' apis.google.com vercel.live; style-src 'self' 'unsafe-inline' *.googleapis.com; frame-ancestors 'none'",
  },
  {
    key: "referrer-policy",
    value: "same-origin",
  },
  {
    key: "referrer-policy",
    value: "same-origin",
  },
  {
    key: "strict-transport-security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "x-content-type-options",
    value: "nosniff",
  },
  {
    key: "x-dns-prefetch-control",
    value: "on",
  },
  {
    key: "x-frame-options",
    value: "DENY",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { appDir: true },
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
  headers: async () => {
    return [{ source: "/:path*", headers }];
  },
};

module.exports = withSentryConfig(
  withPwa(nextConfig),
  { silent: true },
  { hideSourceMaps: true }
);
