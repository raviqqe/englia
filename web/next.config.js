const { withSentryConfig } = require("@sentry/nextjs");
const withPwa = require("next-pwa")({ dest: "public" });

/** @type {import('next').NextConfig} */
const nextConfig = { experimental: { appDir: true } };

module.exports = withSentryConfig(
  withPwa(nextConfig),
  { silent: true },
  { hideSourcemaps: true }
);
