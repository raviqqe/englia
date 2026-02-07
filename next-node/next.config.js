import { fileURLToPath } from "node:url";
import configuration from "@dictionary/application/configuration";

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
export default {
  headers: () => [{ headers, source: "/:path*" }],
  output: "standalone",
  outputFileTracingRoot: fileURLToPath(import.meta.resolve("..")),
  poweredByHeader: false,
};
