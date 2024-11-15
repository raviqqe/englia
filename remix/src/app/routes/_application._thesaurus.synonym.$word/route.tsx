import { type SEOHandle } from "@nasa-gcn/remix-seo";
import { capitalize } from "@raviqqe/loscore";
import { type MetaFunction, useLoaderData, useParams } from "@remix-run/react";
import {
  type LoaderFunctionArgs,
  type TypedResponse,
} from "@remix-run/server-runtime";
import {
  isAntonymPage,
  useThesaurus,
} from "../_application._thesaurus/hooks/thesaurus.js";
import { SideBar } from "./SideBar.js";
import styles from "./route.module.scss";
import words from "~/../data/words.json";
import { AiBadge } from "~/app/components/AiBadge.js";
import { Title } from "~/app/components/Title.js";
import { ShareButton } from "~/app/components/client/ShareButton.js";
import { ThesaurusWordSet } from "~/app/components/client/ThesaurusWordSet.js";
import {
  generateOpenGraph,
  redirectToCanonicalForm,
} from "~/app/utility/server.js";
import {
  buildAntonymUrl,
  buildSynonymUrl,
  cachedData,
  createTitle,
  mergeMeta,
  type RemixData,
} from "~/app/utility.js";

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
}: LoaderFunctionArgs): Promise<RemixData<null> | TypedResponse<never>> =>
  (await redirectToCanonicalForm(
    isAntonymPage(new URL(request.url)) ? "/antonym" : "/synonym",
    word,
  )) ?? cachedData(null);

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
      <SideBar word={word} />
    </>
  );
};
