import { string, parse } from "valibot";
import configuration from "./configuration.json";

const getEnvironmentVariable = (name: string): string =>
  parse(string(), process.env[name]);

export const productionBuild: boolean = process.env.NODE_ENV === "production";

// TODO Set different base URLs depending on `NODE_ENV` and `VERCEL_ENV` environment variables
// when server-to-server fetch calls on SSG are fixed in Next.js.
export const baseUrl = `https://${configuration.domain}`;

export const cloudflare = {
  kvNamespace: getEnvironmentVariable("CLOUDFLARE_KV_NAMESPACE"),
  r2Bucket: getEnvironmentVariable("CLOUDFLARE_R2_BUCKET"),
  r2AccessKeyId: getEnvironmentVariable("CLOUDFLARE_R2_ACCESS_KEY_ID"),
  r2SecretAccessKey: getEnvironmentVariable("CLOUDFLARE_R2_SECRET_ACCESS_KEY"),
};
