import { Suspense } from "react";
import { Loading } from "../Loading";
import { Message } from "../Message";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { type Synonym } from "@/domain";
import { synonymLister } from "@/main/server";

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
      <WordPillLink prefetch={false} type="synonym" word={result.value.word} />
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
        iterator={synonymLister.list(word)[Symbol.asyncIterator]()}
        word={word}
      />
    </Suspense>
  </WordPillSet>
);
