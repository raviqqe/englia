import { type SEOHandle } from "@nasa-gcn/remix-seo";
import { capitalize } from "@raviqqe/loscore";
import { useLoaderData, useParams, type MetaFunction } from "@remix-run/react";
import words from "~/../data/words.json";
import {
  isAntonymPage,
  useThesaurus,
} from "../_application._thesaurus/hooks/thesaurus.js";
import { SideBar } from "./SideBar.js";
import styles from "./route.module.scss";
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
  createTitle,
  mergeMeta,
} from "~/app/utility.js";
import { LoaderFunctionArgs, TypedResponse } from "@remix-run/server-runtime";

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

export const loader = ({
  params: { word = "" },
  request,
}: LoaderFunctionArgs): Promise<TypedResponse<never> | null> => {
  return redirectToCanonicalForm(
    isAntonymPage(new URL(request.url)) ? "/antonym" : "/synonym",
    word,
  );
};

export default (): JSX.Element => {
  const { word = "" } = useParams();
  const { antonyms } = useThesaurus();
  const pluralTitle = antonyms ? "antonyms" : "synonyms";

  useLoaderData<typeof loader>();

  return (
    <>
      <div className={styles.content}>
        <div className={styles.titleContainer}>
          <Title badge={<AiBadge />}>
            {capitalize(pluralTitle)} of "{word}"
          </Title>
          <ShareButton />
        </div>
        <ThesaurusWordSet antonyms={antonyms} word={word} />
      </div>
      <SideBar word={word} />
    </>
  );
};
