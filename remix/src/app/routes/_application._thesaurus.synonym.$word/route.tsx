import { useParams, type MetaFunction } from "@remix-run/react";
import { WordPage } from "../_application._thesaurus/WordPage.js";
import { ThesaurusWordSet } from "~/app/components/client/ThesaurusWordSet.js";
import { generateOpenGraph } from "~/app/utility/server.js";
import { buildSynonymUrl, createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches, params: { word = "" } }) => {
  const title = createTitle(`Synonyms of "${word}"`);

  return mergeMeta(matches, [
    ...generateOpenGraph({
      title,
      url: buildSynonymUrl(word),
      word,
    }),
    { title },
  ]);
};

export default (): JSX.Element => {
  const { word = "" } = useParams();

  // TODO Redirect to a canonical form.
  //await redirectToCanonicalForm("/synonym", word);

  return (
    <WordPage pluralTitle="synonyms" word={word}>
      <ThesaurusWordSet antonyms={false} word={word} />
    </WordPage>
  );
};
