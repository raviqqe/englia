import configuration from "@dictionary/application/configuration";
import { type WikipediaPage } from "@dictionary/application/infrastructure";
import type * as domain from "@dictionary/domain";
import { type SEOHandle } from "@nasa-gcn/remix-seo";
import { type LoaderFunctionArgs } from "@remix-run/cloudflare";
import {
  Await,
  type MetaFunction,
  Outlet,
  useLoaderData,
  useNavigation,
  useParams,
} from "@remix-run/react";
import {
  type TypedDeferredData,
  type TypedResponse,
} from "@remix-run/server-runtime";
import { Suspense } from "react";
import { WordDefinitionContainer } from "./WordDefinitionContainer.js";
import styles from "./route.module.css";
import words from "~/../data/words.json";
import { Footer } from "~/app/components/Footer.js";
import { ReferenceList } from "~/app/components/ReferenceList.js";
import { SimilarWordList } from "~/app/components/SimilarWordList.js";
import { WiktionaryNotice } from "~/app/components/WiktionaryNotice.js";
import { WordDefinition } from "~/app/components/WordDefinition.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";
import { useSearchHistorySave } from "~/app/hooks/search-history-save.js";
import {
  generateOpenGraph,
  redirectToCanonicalForm,
} from "~/app/utility/server.js";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  cachedDefer,
  createTitle,
  generateWordDefinitionDescription,
  mergeMeta,
} from "~/app/utility.js";
import utilityStyles from "~/app/utility.module.css";
import { serverApiClient } from "~/main/edge/server-api-client.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const handle: SEOHandle = {
  getSitemapEntries: () =>
    words.map((word) => ({ route: `/definition/${word}` })),
};

export const meta: MetaFunction<typeof loader> = ({
  data: { definition = null } = {},
  matches,
  params: { word = "" },
}) => {
  const canonicalUrl = buildCanonicalWordUrl(definition);
  const title = createTitle(word + " - Definition & Meaning");
  const description = generateWordDefinitionDescription(word, definition);

  return mergeMeta(matches, [
    ...generateOpenGraph({
      description,
      title,
      url: buildDefinitionUrl(word),
      word,
    }),
    { title },
    {
      content: description,
      name: "description",
    },
    ...(canonicalUrl
      ? [
          {
            href: canonicalUrl,
            rel: "canonical",
            tagName: "link",
          },
        ]
      : []),
  ]);
};

export const loader = async ({
  params: { word = "" },
}: LoaderFunctionArgs): Promise<
  | TypedDeferredData<{
      definition: domain.WordDefinition | null;
      loaderDefinition: domain.WordDefinition;
      loaderSimilarWords: string[];
      similarWords: Promise<string[]>;
      wikipediaPage: Promise<WikipediaPage | null>;
    }>
  | TypedResponse<unknown>
> => {
  const [redirect, definition, loaderDefinition, loaderSimilarWords] =
    await Promise.all([
      redirectToCanonicalForm("/definition", word),
      wordDefinitionFinder.find(word),
      wordDefinitionFinder.find(configuration.loaderWord),
      serverApiClient.listSimilarWords(configuration.loaderWord),
    ]);

  if (redirect) {
    return redirect;
  } else if (!loaderDefinition) {
    throw new Error("Empty loader word definition");
  }

  return cachedDefer({
    definition,
    loaderDefinition,
    loaderSimilarWords,
    similarWords: serverApiClient.listSimilarWords(word),
    wikipediaPage: serverApiClient.findWikipediaPage(word),
  });
};

const SaveSearchHistory = ({ word }: { word: string }): null => {
  useSearchHistorySave(word);

  return null;
};

export default (): JSX.Element => {
  const { word = "" } = useParams();
  const {
    definition,
    loaderDefinition,
    loaderSimilarWords,
    similarWords,
    wikipediaPage,
  } = useLoaderData<typeof loader>();
  const { state } = useNavigation();

  return state === "loading" ? (
    <WordDefinitionContainer
      className={utilityStyles.loading}
      word={configuration.loaderWord}
    >
      <WordDefinition actionable definition={loaderDefinition} />
    </WordDefinitionContainer>
  ) : (
    <>
      <WordDefinitionContainer word={word}>
        {definition ? (
          <>
            <WordDefinition actionable definition={definition} />
            <SaveSearchHistory word={word} />
          </>
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </WordDefinitionContainer>
      <aside className={styles.sideBar}>
        <Suspense
          fallback={
            <SimilarWordList
              className={utilityStyles.loading}
              words={loaderSimilarWords}
            />
          }
        >
          <Await resolve={similarWords}>
            {(words) => <SimilarWordList words={words} />}
          </Await>
          <Suspense
            fallback={
              <ReferenceList
                className={utilityStyles.loading}
                page={null}
                word={configuration.loaderWord}
              />
            }
          >
            {definition && (
              <Await resolve={wikipediaPage}>
                {(page) => <ReferenceList page={page} word={word} />}
              </Await>
            )}
            <Footer className={styles.footer}>
              <WiktionaryNotice />
            </Footer>
            <GoogleAd />
          </Suspense>
        </Suspense>
      </aside>
      <Outlet />
    </>
  );
};
