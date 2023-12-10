import configuration from "./configuration.json";

export const productionBuild: boolean = process.env.NODE_ENV === "production";

// TODO Set different base URLs depending on `NODE_ENV` and `VERCEL_ENV` environment variables
// when server-to-server fetch calls on SSG are fixed in Next.js.
export const baseUrl = `https://${configuration.domain}`;

export const cloudflare = {
  kvNamespace: process.env.CLOUDFLARE_KV_NAMESPACE ?? "",
  r2BucketName: process.env.CLOUDFLARE_R2_BUCKET_NAME ?? "",
};
