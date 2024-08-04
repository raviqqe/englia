import { type SEOHandle } from "@nasa-gcn/remix-seo";
import { useParams, type MetaFunction } from "@remix-run/react";
import words from "~/../data/words.json";
import { WordPage } from "../_application._thesaurus/WordPage.js";
import {
  isAntonymPage,
  useThesaurus,
} from "../_application._thesaurus/hooks/thesaurus.js";
import { ThesaurusWordSet } from "~/app/components/client/ThesaurusWordSet.js";
import { generateOpenGraph } from "~/app/utility/server.js";
import {
  buildAntonymUrl,
  buildSynonymUrl,
  createTitle,
  mergeMeta,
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

export default (): JSX.Element => {
  const { word = "" } = useParams();
  const { antonyms } = useThesaurus();

  // TODO Redirect to a canonical form.
  //await redirectToCanonicalForm("/synonym", word);

  return (
    <WordPage pluralTitle={antonyms ? "antonyms" : "synonyms"} word={word}>
      <ThesaurusWordSet antonyms={antonyms} word={word} />
    </WordPage>
  );
};
