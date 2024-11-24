import configuration from "@dictionary/application/configuration";
import { type WordDefinition } from "@dictionary/domain";
import { mapValues, uniqueBy } from "@raviqqe/loscore";
import {
  isAndroid,
  isChrome,
  isEdge,
  isIOS,
  isMacOs,
  isSafari,
  isWindows,
} from "react-device-detect";
import {
  data,
  type MetaDescriptor,
  type MetaFunction,
  redirect,
} from "react-router";
import { type PlatformProxy } from "wrangler";

export interface AppLoadContext {
  cloudflare: Omit<PlatformProxy<Env>, "dispose">;
}

export type RemixData<T> = ReturnType<typeof data<T>>;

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
                ({ definitions, partOfSpeech }) =>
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
  sharedCacheAge: number,
  revalidationAge: number,
): Headers =>
  new Headers([
    [
      "cache-control",
      [
        "public",
        `max-age=${cacheAge}`,
        `s-maxage=${sharedCacheAge}`,
        `stale-while-revalidate=${revalidationAge}`,
      ].join(","),
    ],
  ]);

export const pageRouteHeaders: Headers = buildQueryRouteHeaders(
  configuration.http.page.cacheAge,
  configuration.http.page.sharedCacheAge,
  configuration.http.page.revalidationAge,
);

export const queryRouteHeaders: Headers = buildQueryRouteHeaders(
  configuration.http.query.cacheAge,
  configuration.http.query.sharedCacheAge,
  configuration.http.query.revalidationAge,
);

export const cachedData = <T>(value: T): RemixData<T> =>
  data(value, { headers: pageRouteHeaders });

export const cachedRedirect = (path: string): never =>
  redirect(path, { headers: pageRouteHeaders }) as unknown as never;

// On SSG, Next.js passes a slug of `[foo]`.
export const decodeParameters = (
  parameters: Record<string, string | string[]>,
): Record<string, string> =>
  mapValues(parameters, (slug) =>
    Array.isArray(slug) ? (slug.map(decodeSlug)[0] ?? "") : decodeSlug(slug),
  );

const decodeSlug = (slug: string): string =>
  slug.startsWith("[") && slug.endsWith("]") ? "" : decodeURIComponent(slug);

export const mergeMeta = (
  matches: Parameters<MetaFunction>[0]["matches"],
  meta: MetaDescriptor[],
): Parameters<MetaFunction>[0]["matches"][0]["meta"] => [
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
