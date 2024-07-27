import { parse, optional, string } from "valibot";

const validateVariable = (value: unknown): string => {
  if (typeof value !== "string") {
    throw new Error("A required environment variable is not defined");
  }

  return value;
};

export const production: boolean = import.meta.env.PROD;

export const baseUrl: string | undefined =
  typeof window === "object"
    ? undefined
    : (parse(optional(string()), import.meta.env.VITE_CF_PAGES_URL) ??
      import.meta.env.BASE_URL);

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

export const openAiApiKey = validateVariable(
  import.meta.env.VITE_OPENAI_API_KEY,
);
