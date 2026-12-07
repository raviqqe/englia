import configuration from "@dictionary/application/configuration";
import { capitalize } from "@raviqqe/loscore";
import classNames from "classnames";
import { type JSX, Suspense } from "react";
import {
  Await,
  type LoaderFunctionArgs,
  type MetaFunction,
  useLoaderData,
  useParams,
} from "react-router";
import words from "~/../data/words.json" with { type: "json" };
import { AiBadge } from "~/app/components/AiBadge.js";
import { FoldableWordDefinitionPreview } from "~/app/components/client/FoldableWordDefinitionPreview.js";
import { ShareButton } from "~/app/components/client/ShareButton.js";
import { ThesaurusWordSet } from "~/app/components/client/ThesaurusWordSet.js";
import { SimilarWordList } from "~/app/components/SimilarWordList.js";
import { Title } from "~/app/components/Title.js";
import type { SitemapHandle } from "~/app/sitemap.js";
import {
  generateOpenGraph,
  redirectToCanonicalForm,
} from "~/app/utility/server.js";
import {
  buildAntonymUrl,
  buildSynonymUrl,
  createTitle,
  mergeMeta,
} from "~/app/utility.js";
import utilityStyles from "~/app/utility.module.css";
import { serverApiClient } from "~/main/edge/server-api-client.js";
import {
  isAntonymPage,
  useThesaurus,
} from "../_application._thesaurus/hooks/thesaurus.js";
import styles from "./route.module.scss";

export const handle: SitemapHandle = {
  getSitemapEntries: (request) =>
    words.map((word) => ({
      route: `/${isAntonymPage(new URL(request.url)) ? "antonym" : "synonym"}/${word}`,
    })),
};

export const meta: MetaFunction = ({
  location,
  matches,
  params: { word = "" },
}) => {
  const antonym = isAntonymPage(location);
  const title = createTitle(
    `${antonym ? "Antonyms" : "Synonyms"} of "${word}"`,
  );

  return mergeMeta(matches, [
    ...generateOpenGraph({
      title,
      url: (antonym ? buildAntonymUrl : buildSynonymUrl)(word),
      word,
    }),
    { title },
  ]);
};

export const loader = async ({
  params: { word = "" },
  request,
}: LoaderFunctionArgs): Promise<{
  loaderSimilarWords: string[];
  similarWords: Promise<string[]>;
} | null> => {
  await redirectToCanonicalForm(
    isAntonymPage(new URL(request.url)) ? "/antonym" : "/synonym",
    word,
  );

  return {
    loaderSimilarWords: await serverApiClient.listSimilarWords(
      configuration.loaderWord,
    ),
    similarWords: serverApiClient.listSimilarWords(word),
  };
};

export default (): JSX.Element => {
  // TODO Remove `null` handling after all cache is evicted.
  const { loaderSimilarWords, similarWords } = useLoaderData<
    typeof loader
  >() ?? {
    loaderSimilarWords: [],
    similarWords: [],
  };
  const { word = "" } = useParams();
  const { antonyms } = useThesaurus();

  return (
    <>
      <div className={styles.content}>
        <div className={styles.titleContainer}>
          <Title badge={<AiBadge />}>
            {capitalize(antonyms ? "antonyms" : "synonyms")} of "{word}"
          </Title>
          <ShareButton />
        </div>
        <ThesaurusWordSet antonyms={antonyms} word={word} />
      </div>
      <aside className={styles.sideBar}>
        <FoldableWordDefinitionPreview word={word} />
        <Suspense
          fallback={
            <SimilarWordList
              className={classNames(styles.similarWords, utilityStyles.loading)}
              words={loaderSimilarWords}
            />
          }
        >
          <Await resolve={similarWords}>
            {(words) => (
              <SimilarWordList
                className={styles.similarWords}
                type={antonyms ? "antonym" : "synonym"}
                words={words}
              />
            )}
          </Await>
        </Suspense>
      </aside>
    </>
  );
};
