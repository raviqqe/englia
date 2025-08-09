import configuration from "@dictionary/application/configuration";
import withRspack from "next-rspack";

const headers = [
  {
    key: "access-control-allow-origin",
    value: `https://${configuration.domain.main}`,
  },
  {
    key: "access-control-allow-headers",
    value: "authorization,content-type",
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
    key: "x-dns-prefetch-control",
    value: "on",
  },
];

/** @type {import('next').NextConfig} */
export default withRspack({
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  headers: () => [{ source: "/:path*", headers }],
  webpack: (configuration) => ({
    ...configuration,
    resolve: {
      ...configuration.resolve,
      extensionAlias: {
        ".js": [".ts", ".tsx", ".js"],
      },
    },
  }),
});
