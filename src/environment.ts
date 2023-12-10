import { string, parse } from "valibot";
import configuration from "./configuration.json";

const parseEnvironmentVariable = (variable: string | undefined): string =>
  parse(string(), variable);

export const productionBuild: boolean = process.env.NODE_ENV === "production";

// TODO Set different base URLs depending on `NODE_ENV` and `VERCEL_ENV` environment variables
// when server-to-server fetch calls on SSG are fixed in Next.js.
export const baseUrl = `https://${configuration.domain}`;

export const cloudflare = {
  kvNamespace: parseEnvironmentVariable(process.env.CLOUDFLARE_KV_NAMESPACE),
  r2Bucket: parseEnvironmentVariable(process.env.CLOUDFLARE_R2_BUCKET),
  r2AccessKeyId: parseEnvironmentVariable(
    process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
  ),
  r2SecretAccessKey: parseEnvironmentVariable(
    process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  ),
};
