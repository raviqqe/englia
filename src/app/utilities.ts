import {
  isAndroid,
  isChrome,
  isEdge,
  isIOS,
  isMacOs,
  isSafari,
  isWindows,
} from "react-device-detect";
import configuration from "@/configuration.json";
import { type WordDefinition } from "@/domain";

const maxDescriptionLength = 150;

export const emptyName = "-";

export const createTitle = (title: string): string =>
  title + " | " + configuration.name;

export const sanitizeInput = (input: string): string =>
  input.replace(/[/[\]]/, "");

export const decodeWordSlug = (word: string, defaultWord: string): string => {
  word = decodeURIComponent(word);

  // On SSG, Next.js passes a slug of `[word]`.
  return word === "[word]" ? defaultWord : word;
};

export const isSsmlAvailable = (): boolean =>
  (isChrome && (isAndroid || isIOS || isMacOs || isWindows)) || isEdge;

export const generateWordDefinitionDescription = (
  word: string,
  definition: WordDefinition | null
): string =>
  definition
    ? (
        word +
        " - " +
        definition.etymologies
          .map(({ partsOfSpeech }) =>
            partsOfSpeech
              .map(
                ({ partOfSpeech, definitions }) =>
                  partOfSpeech +
                  " " +
                  definitions
                    .map(
                      ({ description }, index) => `${index + 1}. ${description}`
                    )
                    .join(" ")
              )
              .join(" ")
          )
          .join(" ")
      ).slice(0, maxDescriptionLength) + "…"
    : `"${word}" is not found in our dictionary.`;

export const buildDefinitionUrl = (word: string): string =>
  `/definition/${encodeURIComponent(word)}`;

export const buildCanonicalUrl = (path: string): string =>
  `https://${configuration.domain}${path}`;

export const buildCanonicalWordUrl = (
  definition: WordDefinition | null
): string | null => {
  const definitionWord = definition?.etymologies[0]?.word;

  return definitionWord
    ? buildCanonicalUrl(`/definition/${definitionWord}`)
    : null;
};

export const buildDefinitionLinkTitle = (word: string): string =>
  "Definition of " + word;

export const isIdleCallbackAvailable = (): boolean =>
  typeof window === "object" && "requestIdleCallback" in window && !isSafari;

const age = 60;
const expiry = 7 * 24 * 60 * 60;

export const defaultRouteHeaders: Record<string, string> = {
  "cache-control": [
    `max-age=${age}`,
    `s-maxage=${age}`,
    `stale-while-revalidate=${expiry}`,
  ].join(" "),
};
