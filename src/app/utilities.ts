import {
  isAndroid,
  isChrome,
  isEdge,
  isIOS,
  isMacOs,
  isWindows,
} from "react-device-detect";
import configuration from "@/configuration.json.js";

export const createTitle = (sections: string[]): string =>
  [...sections, configuration.name].join(" | ");

export const sanitizeInput = (input: string): string =>
  input.replace(/[/[\]]/, "");

export const decodeWordSlug = (word: string, defaultWord: string): string => {
  word = decodeURIComponent(word);

  // On SSG, Next.js passes a slug of `[word]`.
  return word === "[word]" ? defaultWord : word;
};

export const isSsmlAvailable = (): boolean =>
  (isChrome && (isAndroid || isIOS || isMacOs || isWindows)) || isEdge;
