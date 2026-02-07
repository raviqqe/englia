import configuration from "@dictionary/application/configuration";
import type { SEOHandle } from "@nasa-gcn/remix-seo";
import { capitalize } from "@raviqqe/loscore";
import { type JSX, Suspense } from "react";
import {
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
import { Title } from "~/app/components/Title.js";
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
import {
  isAntonymPage,
  useThesaurus,
} from "../_application._thesaurus/hooks/thesaurus.js";
import styles from "./route.module.scss";

export const handle: SEOHandle = {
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
}: LoaderFunctionArgs): Promise<null> => {
  await redirectToCanonicalForm(
    isAntonymPage(new URL(request.url)) ? "/antonym" : "/synonym",
    word,
  );

  return null;
};

export default (): JSX.Element => {
  useLoaderData<typeof loader>();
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
        <Suspense
          fallback={
            <FoldableWordDefinitionPreview
              className={utilityStyles.loading}
              word={configuration.loaderWord}
            />
          }
        >
          <FoldableWordDefinitionPreview word={word} />
        </Suspense>
      </aside>
    </>
  );
};
