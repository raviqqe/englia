import configuration from "@dictionary/application/configuration";
import type { NextConfig } from "next";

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

export default {
  headers: () => [{ headers, source: "/:path*" }],
  poweredByHeader: false,
} satisfies NextConfig;
