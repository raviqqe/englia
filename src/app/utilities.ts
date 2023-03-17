import {
  isAndroid,
  isChrome,
  isEdge,
  isIOS,
  isMacOs,
  isWindows,
} from "react-device-detect";
import configuration from "@/configuration.json";
import { type IWordDefinition } from "@/domain";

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
  definition: IWordDefinition | null
): string =>
  definition
    ? definition.etymologies
        .map(({ partsOfSpeech }) =>
          partsOfSpeech
            .map(({ definitions }) =>
              definitions.map(({ description }) => description).join(" ")
            )
            .join(" ")
        )
        .join(" ")
        .slice(0, 80) +
      `… See more about definitions, pronunciation, and examples of "${word}."`
    : `"${word}" is not found in our dictionary.`;

export const buildDefinitionUrl = (word: string): string =>
  `/definition/${encodeURIComponent(word)}`;
