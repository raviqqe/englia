import configuration from "@/configuration.json";

export const createTitle = (subtitle: string): string =>
  subtitle + " | " + configuration.name;
