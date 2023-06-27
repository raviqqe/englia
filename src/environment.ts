import configuration from "./configuration.json";

export const productionBuild: boolean = process.env.NODE_ENV === "production";

export const baseUrl: string = `https://${configuration.domain}`;
