import configuration from "./configuration.json";

export const baseUrl: string =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "development"
    ? "http://localhost:3000"
    : process.env.VERCEL_ENV === "preview"
    ? `https://${process.env.VERCEL_URL ?? ""}`
    : `https://${configuration.domain}`;
