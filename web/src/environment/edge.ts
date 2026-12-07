import { env } from "node:process";
import { validateVariable } from "./utility.js";

const cloudflareAccountId = validateVariable(env.CLOUDFLARE_ACCOUNT_ID);

export const cloudflare = {
  accountId: cloudflareAccountId,
  apiToken: validateVariable(env.CLOUDFLARE_API_TOKEN),
  kv: {
    namespaceId: validateVariable(env.CLOUDFLARE_KV_NAMESPACE_ID),
  },
  r2: {
    accessKeyId: validateVariable(env.CLOUDFLARE_R2_ACCESS_KEY_ID),
    bucket: validateVariable(env.CLOUDFLARE_R2_BUCKET),
    // spell-checker: disable-next-line
    endpoint: `https://${cloudflareAccountId}.r2.cloudflarestorage.com`,
    secretAccessKey: validateVariable(env.CLOUDFLARE_R2_SECRET_ACCESS_KEY),
  },
};

export const openAiApiKey = validateVariable(env.OPENAI_API_KEY);
