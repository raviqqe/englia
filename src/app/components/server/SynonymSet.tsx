import { Suspense } from "react";
import { Loading } from "../Loading";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { type Synonym } from "@/domain";
import { thesaurusService } from "@/main/server";

const SynonymList = async ({
  iterator,
}: {
  iterator: AsyncIterator<Synonym>;
}): Promise<JSX.Element | null> => {
  const result = await iterator.next();

  return result.done ? null : (
    <>
      <WordPillLink word={result.value.word} />
      <Suspense fallback={<Loading />}>
        {/* @ts-expect-error server component */}
        <SynonymList iterator={iterator} />
      </Suspense>
    </>
  );
};

interface Props {
  word: string;
}

// TODO Move this to a server component.
export const SynonymSet = ({ word }: Props): JSX.Element => (
  <WordPillSet>
    <Suspense fallback={<Loading />}>
      {/* @ts-expect-error server component */}
      <SynonymList
        iterator={thesaurusService.list(word)[Symbol.asyncIterator]()}
      />
    </Suspense>
  </WordPillSet>
);
