import configuration from "@dictionary/application/configuration";
import { string, parse } from "valibot";

export const environmentVariables = import.meta.env;

const getEnvironmentVariable = (name: string): string =>
  parse(string(), environmentVariables[name]);

export const production: boolean =
  environmentVariables.NODE_ENV === "production";

// TODO Set different base URLs depending on `NODE_ENV` and `VERCEL_ENV` environment variables
// when server-to-server fetch calls on SSG are fixed in Next.js.
export const baseUrl = `https://${configuration.domain.main}`;

const cloudflareAccountId = getEnvironmentVariable("CLOUDFLARE_ACCOUNT_ID");

export const cloudflare = {
  accountId: cloudflareAccountId,
  apiToken: getEnvironmentVariable("CLOUDFLARE_API_TOKEN"),
  kv: {
    namespaceId: getEnvironmentVariable("CLOUDFLARE_KV_NAMESPACE_ID"),
  },
  r2: {
    accessKeyId: getEnvironmentVariable("CLOUDFLARE_R2_ACCESS_KEY_ID"),
    bucket: getEnvironmentVariable("CLOUDFLARE_R2_BUCKET"),
    // spell-checker: disable-next-line
    endpoint: `https:${cloudflareAccountId}.r2.cloudflarestorage.com`,
    secretAccessKey: getEnvironmentVariable("CLOUDFLARE_R2_SECRET_ACCESS_KEY"),
  },
};

export const openAiApiKey = getEnvironmentVariable("OPENAI_API_KEY");
