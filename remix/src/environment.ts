import configuration from "@dictionary/application/configuration";

const getEnvironmentVariable = (value: unknown): string => {
  if (typeof value !== "string") {
    throw new Error("A required environment variable is not defined");
  }

  return value;
};

export const production: boolean = import.meta.env.PROD;

// TODO Set different base URLs depending on `NODE_ENV` and `VERCEL_ENV` environment variables
// when server-to-server fetch calls on SSG are fixed in Next.js.
export const baseUrl = `https://${configuration.domain.main}`;

const cloudflareAccountId = getEnvironmentVariable(
  import.meta.env.VITE_CLOUDFLARE_ACCOUNT_ID,
);

export const cloudflare = {
  accountId: cloudflareAccountId,
  apiToken: getEnvironmentVariable(import.meta.env.VITE_CLOUDFLARE_API_TOKEN),
  kv: {
    namespaceId: getEnvironmentVariable(
      import.meta.env.VITE_CLOUDFLARE_KV_NAMESPACE_ID,
    ),
  },
  r2: {
    accessKeyId: getEnvironmentVariable(
      import.meta.env.VITE_CLOUDFLARE_R2_ACCESS_KEY_ID,
    ),
    bucket: getEnvironmentVariable(import.meta.env.VITE_CLOUDFLARE_R2_BUCKET),
    // spell-checker: disable-next-line
    endpoint: `https:${cloudflareAccountId}.r2.cloudflarestorage.com`,
    secretAccessKey: getEnvironmentVariable(
      import.meta.env.VITE_CLOUDFLARE_R2_SECRET_ACCESS_KEY,
    ),
  },
};

export const openAiApiKey = getEnvironmentVariable(
  import.meta.env.VITE_OPENAI_API_KEY,
);
