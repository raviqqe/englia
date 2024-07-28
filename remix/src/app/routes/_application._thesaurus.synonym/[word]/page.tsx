import { type MetaFunction } from "@remix-run/react";
import { WordPage } from "../../_application._thesaurus/WordPage.js";
import { ThesaurusWordSet } from "~/app/components/client/ThesaurusWordSet.js";
import {
  generateOpenGraph,
  redirectToCanonicalForm,
} from "~/app/utility/server.js";
import {
  buildSynonymUrl,
  createTitle,
  decodeParameters,
} from "~/app/utility.js";

interface Props {
  params: {
    word: string;
  };
}

export const meta: MetaFunction = ({ params: { word = "" } }) => {
  const title = createTitle(`Antonyms of "${word}"`);

  return [
    ...generateOpenGraph({
      title,
      url: buildSynonymUrl(word),
      word,
    }),
    { title },
  ];
};

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";

  await redirectToCanonicalForm("/synonym", word);

  return (
    <WordPage pluralTitle="synonyms" word={word}>
      <ThesaurusWordSet antonyms={false} word={word} />
    </WordPage>
  );
};
