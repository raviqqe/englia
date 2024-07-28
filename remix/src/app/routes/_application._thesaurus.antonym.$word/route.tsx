import { useParams, type MetaFunction } from "@remix-run/react";
import { WordPage } from "../_application._thesaurus/WordPage.js";
import { ThesaurusWordSet } from "~/app/components/client/ThesaurusWordSet.js";
import { generateOpenGraph } from "~/app/utility/server.js";
import { buildAntonymUrl, createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches, params: { word = "" } }) => {
  const title = createTitle(`Antonyms of "${word}"`);

  return mergeMeta(matches, [
    ...generateOpenGraph({
      title,
      url: buildAntonymUrl(word),
      word,
    }),
    { title },
  ]);
};

export default (): JSX.Element => {
  const { word = "" } = useParams();

  // TODO Redirect to a canonical form.
  //await redirectToCanonicalForm("/antonym", word);

  return (
    <WordPage pluralTitle="antonyms" word={word}>
      <ThesaurusWordSet antonyms word={word} />
    </WordPage>
  );
};
