import { type Metadata } from "next";
import { NotFound } from "../../NotFound.jsx";
import { WordPage } from "../../WordPage.jsx";
import { ThesaurusWordSet } from "@/app/components/client/ThesaurusWordSet.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { createTitle, decodeParameters } from "@/app/utility.js";
import { wordExistenceChecker } from "@/main/edge/word-existence-checker.js";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = ({ params }: Props): Metadata => ({
  title: createTitle(`Synonyms of "${decodeParameters(params).word ?? ""}"`),
});

export default async ({ params }: Props): Promise<JSX.Element | null> => {
  const word = decodeParameters(params).word ?? "";

  // TODO Use the `notFound` function when it is fixed.
  if (!(await wordExistenceChecker.check(word))) {
    return <NotFound />;
  }

  await redirectToCanonicalForm("/synonym", word);

  return (
    <WordPage pluralTitle="synonyms" word={word}>
      <ThesaurusWordSet antonyms={false} word={word} />
    </WordPage>
  );
};
