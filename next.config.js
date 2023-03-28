import { flow } from "lodash-unified";
import withBundleAnalyzer from "@next/bundle-analyzer";
import withPwa from "@ducanh2912/next-pwa";
import TerserPlugin from "terser-webpack-plugin";
import configuration from "./src/configuration.json" assert { type: "json" };

const headers = [
  {
    key: "referrer-policy",
    value: "same-origin",
  },
  {
    key: "x-content-type-options",
    value: "nosniff",
  },
  {
    key: "x-dns-prefetch-control",
    value: "on",
  },
];

/** @type {import('next').NextConfig} */
const nextConfiguration = {
  experimental: {
    appDir: true,
    // https://github.com/vercel/next.js/issues/42641
    outputFileTracingIgnores: [
      "node_modules/@swc/core-linux-x64-gnu",
      "node_modules/@swc/core-linux-x64-musl",
    ],
  },
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
  headers: () => [{ source: "/:path*", headers }],
  redirects: () => [
    {
      source: "/",
      destination: "/definition",
      permanent: true,
    },
    {
      source: "/about",
      destination: "/about/infinity",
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
    optimization: {
      ...configuration.optimization,
      minimize: true,
      minimizer: [
        new TerserPlugin({
          extractComments: true,
          parallel: true,
          terserOptions: {
            module: true,
            toplevel: true,
          },
        }),
      ],
    },
  }),
};

export default flow(
  withPwa({ dest: "public" }),
  withBundleAnalyzer({ enabled: !!process.env.ANALYZE })
)(nextConfiguration);
