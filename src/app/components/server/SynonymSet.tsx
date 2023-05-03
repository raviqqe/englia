import { Suspense } from "react";
import { Loading } from "../Loading";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { type Synonym } from "@/domain";
import { thesaurusService } from "@/main/server";
import { Message } from "../Message";

const SynonymList = async ({
  initial,
  iterator,
  word,
}: {
  initial?: boolean;
  iterator: AsyncIterator<Synonym>;
  word: string;
}): Promise<JSX.Element | null> => {
  const result = await iterator.next();

  return !result.done ? (
    <>
      <WordPillLink word={result.value.word} />
      <Suspense fallback={<Loading />}>
        {/* @ts-expect-error server component */}
        <SynonymList iterator={iterator} word={word} />
      </Suspense>
    </>
  ) : initial ? (
    <Message>No synonym found for "{word}".</Message>
  ) : null;
};

interface Props {
  word: string;
}

export const SynonymSet = ({ word }: Props): JSX.Element => (
  <WordPillSet>
    <Suspense fallback={<Loading />}>
      {/* @ts-expect-error server component */}
      <SynonymList
        initial
        iterator={thesaurusService.list(word)[Symbol.asyncIterator]()}
        word={word}
      />
    </Suspense>
  </WordPillSet>
);
