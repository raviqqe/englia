import configuration from "@/configuration.json";

export const createTitle = (sections: string[]): string =>
  [...sections, configuration.name].join(" | ");

export const sanitizeInput = (input: string): string =>
  input.replace(/[/[\]]/, "");

export const decodeWordSlug = (word: string, defaultWord: string): string => {
  word = decodeURIComponent(word);

  // On SSG, Next.js passes a slug of `[word]`.
  return word === "[word]" ? defaultWord : word;
};
