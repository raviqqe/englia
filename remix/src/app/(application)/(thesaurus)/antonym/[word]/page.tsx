import { type Metadata } from "next";
import { WordPage } from "../../WordPage.jsx";
import { ThesaurusWordSet } from "@/app/components/client/ThesaurusWordSet.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import {
  buildAntonymUrl,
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
  const title = createTitle(`Antonyms of "${word}"`);

  return {
    openGraph: generateOpenGraph({
      title,
      url: buildAntonymUrl(word),
      word,
    }),
    title,
  };
};

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";

  await redirectToCanonicalForm("/antonym", word);

  return (
    <WordPage pluralTitle="Antonyms" word={word}>
      <ThesaurusWordSet antonyms word={word} />
    </WordPage>
  );
};
