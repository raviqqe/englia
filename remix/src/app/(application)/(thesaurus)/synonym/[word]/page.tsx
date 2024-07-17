import { type Metadata } from "next";
import { WordPage } from "../../WordPage.jsx";
import { ThesaurusWordSet } from "@/app/components/client/ThesaurusWordSet.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import {
  buildSynonymUrl,
  createTitle,
  decodeParameters,
  generateOpenGraph,
} from "@/app/utility.js";

interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = ({ params }: Props): Metadata => {
  const word = decodeParameters(params).word ?? "";
  const title = createTitle(`Synonyms of "${word}"`);

  return {
    openGraph: generateOpenGraph({
      title,
      url: buildSynonymUrl(word),
      word,
    }),
    title,
  };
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
