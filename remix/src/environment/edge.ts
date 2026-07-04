import { validateVariable } from "./utility.js";

const cloudflareAccountId = validateVariable(
  import.meta.env.VITE_CLOUDFLARE_ACCOUNT_ID,
);

export const cloudflare = {
  accountId: cloudflareAccountId,
  apiToken: validateVariable(import.meta.env.VITE_CLOUDFLARE_API_TOKEN),
  kv: {
    namespaceId: validateVariable(
      import.meta.env.VITE_CLOUDFLARE_KV_NAMESPACE_ID,
    ),
  },
  r2: {
    accessKeyId: validateVariable(
      import.meta.env.VITE_CLOUDFLARE_R2_ACCESS_KEY_ID,
    ),
    bucket: validateVariable(import.meta.env.VITE_CLOUDFLARE_R2_BUCKET),
    // spell-checker: disable-next-line
    endpoint: `https://${cloudflareAccountId}.r2.cloudflarestorage.com`,
    secretAccessKey: validateVariable(
      import.meta.env.VITE_CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    ),
  },
};

export const internalTrafficToken = validateVariable(
  import.meta.env.VITE_INTERNAL_TRAFFIC_TOKEN,
);

export const openAiApiKey = validateVariable(
  import.meta.env.VITE_OPENAI_API_KEY,
);
