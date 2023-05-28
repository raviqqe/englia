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
import { type WordDefinition } from "@/domain.js";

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

const buildWordLink = (basePath: string, word: string): string =>
  `${basePath}/${encodeURIComponent(word)}`;

export const buildDefinitionUrl = (word: string): string =>
  buildWordLink("/definition", word);

export const buildSynonymUrl = (word: string): string =>
  buildWordLink("/synonym", word);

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

export const buildSynonymLinkTitle = (word: string): string =>
  "Synonyms of " + word;

export const isIdleCallbackAvailable = (): boolean =>
  typeof window === "object" && "requestIdleCallback" in window && !isSafari;

export const queryRouteHeaders: Record<string, string> = {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  "cache-control": [
    `max-age=${configuration.http.cacheAge}`,
    `s-maxage=${configuration.http.cacheAge}`,
    `stale-while-revalidate=${configuration.http.revalidationAge}`,
  ].join(" "),
};

export const getQueryRouteHeaders = (
  revalidationAge: number
): Record<string, string> => ({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  "cache-control": [
    `max-age=${configuration.http.cacheAge}`,
    `s-maxage=${configuration.http.cacheAge}`,
    `stale-while-revalidate=${revalidationAge}`,
  ].join(" "),
});
