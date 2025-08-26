import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src/app",
  future: {
    // biome-ignore lint/style/useNamingConvention: External API
    unstable_viteEnvironmentApi: true,
  },
  ssr: true,
} satisfies Config;
