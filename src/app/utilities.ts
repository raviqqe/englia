import configuration from "@/configuration.json";

export const createTitle = (sections: string[]): string =>
  [...sections, configuration.name].join(" | ");

export const sanitizeInput = (input: string): string =>
  input.replace(/[/[\]]/, "");
