import configuration from "@dictionary/application/configuration";
import { type WordDefinition } from "@dictionary/domain";
import { mapValues, uniqueBy } from "@raviqqe/loscore";
import { type MetaDescriptor } from "@remix-run/react";
import {
  json,
  type TypedResponse,
  type ServerRuntimeMetaDescriptor,
  defer,
  type TypedDeferredData,
} from "@remix-run/server-runtime";
import { type Metadata } from "next";
import {
  isAndroid,
  isChrome,
  isEdge,
  isIOS,
  isMacOs,
  isSafari,
  isWindows,
} from "react-device-detect";

const maxDescriptionLength = 150;

export const emptyName = "-";

export const createTitle = (title: string): string =>
  title + " | " + configuration.name;

export const sanitizeInput = (input: string): string =>
  input.replace(/[/[\]]/, "");

export const isSsmlAvailable = (): boolean =>
  (isChrome && (isAndroid || isIOS || isMacOs || isWindows)) || isEdge;

export const generateWordDefinitionDescription = (
  word: string,
  definition: WordDefinition | null,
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
                      ({ description }, index) =>
                        `${index + 1}. ${description}`,
                    )
                    .join(" "),
              )
              .join(" "),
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

export const buildAntonymUrl = (word: string): string =>
  buildWordLink("/antonym", word);

export const buildCanonicalUrl = (path: string): string =>
  `https://${configuration.domain.main}${path}`;

export const buildCanonicalWordUrl = (
  definition: WordDefinition | null,
): string | null => {
  const definitionWord = definition?.etymologies[0]?.word;

  return definitionWord
    ? buildCanonicalUrl(`/definition/${definitionWord}`)
    : null;
};

const buildWordLinkTitle = (name: string, word: string): string =>
  `${name} of "${word}"`;

export const buildDefinitionLinkTitle = (word: string): string =>
  buildWordLinkTitle("Definition", word);

export const buildSynonymLinkTitle = (word: string): string =>
  buildWordLinkTitle("Synonyms", word);

export const buildAntonymLinkTitle = (word: string): string =>
  buildWordLinkTitle("Antonyms", word);

export const isBrowser = typeof window === "object";

export const isIdleCallbackAvailable = (): boolean =>
  isBrowser && "requestIdleCallback" in window && !isSafari;

export const buildQueryRouteHeaders = (
  cacheAge: number,
  revalidationAge: number,
): Headers =>
  new Headers([
    [
      "cache-control",
      [
        "public",
        `max-age=${cacheAge}`,
        `s-maxage=${cacheAge}`,
        `stale-while-revalidate=${revalidationAge}`,
      ].join(","),
    ],
  ]);

export const pageRouteHeaders: Headers = buildQueryRouteHeaders(
  configuration.http.page.cacheAge,
  configuration.http.page.revalidationAge,
);

export const queryRouteHeaders: Headers = buildQueryRouteHeaders(
  configuration.http.query.cacheAge,
  configuration.http.query.revalidationAge,
);

export const cachedJson = <T>(value: T): TypedResponse<T> =>
  json(value, { headers: pageRouteHeaders });

export const cachedDefer = <T extends Record<string, unknown>>(
  value: T,
): TypedDeferredData<T> => defer(value, { headers: pageRouteHeaders });

// On SSG, Next.js passes a slug of `[foo]`.
export const decodeParameters = (
  parameters: Record<string, string | string[]>,
): Record<string, string> =>
  mapValues(parameters, (slug) =>
    Array.isArray(slug) ? (slug.map(decodeSlug)[0] ?? "") : decodeSlug(slug),
  );

const decodeSlug = (slug: string): string =>
  slug.startsWith("[") && slug.endsWith("]") ? "" : decodeURIComponent(slug);

export const generateOpenGraph = ({
  word,
  ...rest
}: {
  word: string;
  title: string;
  description?: string;
  url: string;
}): Metadata["openGraph"] => ({
  ...rest,
  images: [
    new URL(
      `/api/og/${encodeURIComponent(word)}`,
      // TODO use `baseUrl` from `environment.ts`.
      `https://${configuration.domain.main}`,
    ),
  ],
  siteName: configuration.title,
});

export const mergeMeta = (
  matches: { meta: ServerRuntimeMetaDescriptor[] }[],
  meta: MetaDescriptor[],
): ServerRuntimeMetaDescriptor[] => [
  ...uniqueBy(
    [...matches.flatMap(({ meta }) => meta), ...meta].toReversed(),
    (descriptor) =>
      "charSet" in descriptor
        ? "charSet"
        : "title" in descriptor
          ? "title"
          : "name" in descriptor
            ? descriptor.name
            : "property" in descriptor
              ? descriptor.property
              : "httpEquiv" in descriptor
                ? descriptor.httpEquiv
                : descriptor,
  ),
];
