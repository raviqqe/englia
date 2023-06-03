import { flow } from "lodash-unified";
import withBundleAnalyzer from "@next/bundle-analyzer";
import withMdx from "@next/mdx";
import { withSentryConfig } from "@sentry/nextjs";
import builder from "content-security-policy-builder";
import configuration from "./src/configuration.json" assert { type: "json" };

const contentSecurityPolicy = builder({
  directives: {
    defaultSrc: ["'self'", "https:"],
    manifestSrc: ["'self'"],
    imgSrc: ["'self'", "data:", "https:"],
    fontSrc: ["'self'", "https:"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https:"],
    frameSrc: ["'self'", "https:"],
    frameAncestors: [
      "'self'",
      "localhost:*",
      configuration.domain,
      "*.vercel.app",
    ],
    mediaSrc: ["'none'"],
    objectSrc: ["'none'"],
    baseUri: ["'none'"],
    reportUri: [configuration.sentry.csp.reportUri],
  },
});

const headers = [
  {
    key: "content-security-policy",
    value: contentSecurityPolicy,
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
const nextConfiguration = {
  experimental: {
    mdxRs: true,
    nextScriptWorkers: true,
    optimizeCss: true,
    // https://github.com/vercel/next.js/issues/42641
    outputFileTracingExcludes: {
      "*": [
        "node_modules/@swc/core-linux-x64-gnu",
        "node_modules/@swc/core-linux-x64-musl",
      ],
    },
    serverActions: true,
    turbo: process.env.CI ? undefined : {},
    webpackBuildWorker: true,
  },
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
  headers: () => [{ source: "/:path*", headers }],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "play.google.com",
        pathname: "/intl/**",
      },
      {
        protocol: "https",
        hostname: "get.microsoft.com",
        pathname: "/images/**",
      },
    ],
  },
  redirects: () => [
    {
      source: "/",
      destination: "/definition",
      permanent: true,
    },
    {
      source: "/.well-known/microsoft-identity-association",
      destination: "/.well-known/microsoft-identity-association.json",
      permanent: true,
    },
  ],
  rewrites: () => ({
    fallback: [
      {
        source: "/__/auth/:path*",
        destination: `https://${configuration.firebase.proxyAuthDomain}/__/auth/:path*`,
      },
    ],
  }),
  webpack: (configuration) => ({
    ...configuration,
    experiments: {
      ...configuration.experiments,
      topLevelAwait: true,
    },
    resolve: {
      ...configuration.resolve,
      extensionAlias: {
        ".js": [".ts", ".js"],
        ".jsx": [".tsx", ".jsx"],
      },
    },
  }),
};

export default flow(
  withMdx(),
  withBundleAnalyzer({ enabled: !!process.env.ANALYZE }),
  (configuration) =>
    withSentryConfig(
      configuration,
      {
        silent: true,
        org: "raviqqe",
        project: "dictionary",
      },
      {
        disableLogger: true,
        hideSourceMaps: true,
        widenClientFileUpload: true,
        // TODO Routes browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers (increases server load)
        // tunnelRoute: "/monitoring",
      }
    )
)(nextConfiguration);
