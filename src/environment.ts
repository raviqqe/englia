import configuration from "./configuration.json";

export const productionBuild: boolean = process.env.NODE_ENV === "production";

export const ci: boolean = !!process.env.CI;

export const baseUrl: string =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "development"
    ? "http://localhost:3000"
    : process.env.VERCEL_ENV === "preview"
    ? `https://${process.env.VERCEL_URL ?? ""}`
    : `https://${configuration.domain}`;
