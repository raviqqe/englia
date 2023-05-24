import configuration from "./configuration.json";

export const baseUrl: string =
  process.env.VERCEL_ENV === "preview"
    ? `https://${process.env.VERCEL_URL ?? ""}`
    : process.env.VERCEL_ENV === "development"
    ? "http://localhost"
    : `https://${configuration.domain ?? ""}`;
