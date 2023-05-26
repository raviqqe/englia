import { flow } from "lodash-unified";
import withBundleAnalyzer from "@next/bundle-analyzer";
import withMdx from "@next/mdx";
import builder from "content-security-policy-builder";
import configuration from "./src/configuration.json" assert { type: "json" };
import { withSentryConfig } from "@sentry/nextjs";

const contentSecurityPolicy = builder({
  directives: {
    defaultSrc: [
      "'self'",
      configuration.domain,
      "dictionary-d4b4f.firebaseapp.com",
      "*.googleapis.com",
      "apis.google.com",
      "play.google.com",
      "get.microsoft.com",
      "*.sentry.io",
      "plausible.io",
      "www.google-analytics.com",
      "vercel.com",
      "assets.vercel.com",
      "vitals.vercel-insights.com",
      "vercel.live",
      "*.pusher.com",
      "pagead2.googlesyndication.com",
    ],
    imgSrc: [
      "'self'",
      "play.google.com",
      "get.microsoft.com",
      "assets.vercel.com",
      "www.google-analytics.com",
      "pagead2.googlesyndication.com",
    ],
    scriptSrc: [
      "'self'",
      "'unsafe-inline'",
      "'unsafe-eval'",
      "apis.google.com",
      "www.googletagmanager.com",
      "plausible.io",
      "vercel.live",
      "*.googlesyndication.com",
      "adservice.google.com",
      "partner.googleadservices.com",
      "https:", // For Google AdSense 😭
    ],
    styleSrc: ["'self'", "'unsafe-inline'"],
    frameSrc: [
      "'self'",
      configuration.domain,
      "vercel.live",
      "googleads.g.doubleclick.net",
      "tpc.googlesyndication.com",
      "www.google.com",
    ],
    frameAncestors: [
      "'self'",
      "localhost:*",
      configuration.domain,
      "*.vercel.app",
    ],
    objectSrc: ["'none'"],
    baseUri: ["'none'"],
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
        destination: `https://${configuration.firebase.authProxyDomain}/__/auth/:path*`,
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
      module.exports,
      {
        // For all available options, see:
        // https://github.com/getsentry/sentry-webpack-plugin#options

        // Suppresses source map uploading logs during build
        silent: true,

        org: "raviqqe",
        project: "dictionary",
      },
      {
        // For all available options, see:
        // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

        // Upload a larger set of source maps for prettier stack traces (increases build time)
        widenClientFileUpload: true,

        // Transpiles SDK to be compatible with IE11 (increases bundle size)
        transpileClientSDK: true,

        // Routes browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers (increases server load)
        tunnelRoute: "/monitoring",

        // Hides source maps from generated client bundles
        hideSourceMaps: true,

        // Automatically tree-shake Sentry logger statements to reduce bundle size
        disableLogger: true,
      }
    )
)(nextConfiguration);
