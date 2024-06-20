import { flow } from "@raviqqe/loscore";
import withBundleAnalyzer from "@next/bundle-analyzer";
import withMdx from "@next/mdx";
import configuration from "@dictionary/application/configuration";

const headers = [
  {
    key: "referrer-policy",
    value: "same-origin",
  },
  {
    key: "strict-transport-security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "x-dns-prefetch-control",
    value: "on",
  },
];

/** @type {import('next').NextConfig} */
const nextConfiguration = {
  experimental: {
    nextScriptWorkers: true,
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
  pageExtensions: ["md", "mdx", "ts", "tsx"],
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
)(nextConfiguration);
