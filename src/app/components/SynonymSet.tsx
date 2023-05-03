import { thesaurusService } from "@/main/server";
import { WordPillSet } from "./WordPillSet";
import { Suspense } from "react";
import { Synonym } from "@/domain";
import { Loading } from "./Loading";
import { WordPillLink } from "./WordPillLink";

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

export const SynonymSet = ({ word }: Props): JSX.Element => {
  return (
    <WordPillSet>
      <Suspense fallback={<Loading />}>
        {/* @ts-expect-error server component */}
        <SynonymList
          iterator={thesaurusService.list(word)[Symbol.asyncIterator]()}
        />
      </Suspense>
    </WordPillSet>
  );
};
