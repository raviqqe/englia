import { defaultImport } from "default-import";
import { type JSX, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { type MetaFunction } from "react-router";
import styles from "./route.module.css";
import { Loading } from "~/app/components/Loading.js";
import { NoWordListMessage } from "~/app/components/NoWordListMessage.js";
import { Section } from "~/app/components/Section.js";
import { SignInRequiredMessage } from "~/app/components/SignInRequiredMessage.js";
import { Title } from "~/app/components/Title.js";
import { WordListList } from "~/app/components/WordListList.js";
import { WordListLink } from "~/app/components/client/WordListLink.js";
import { useFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { useSettings } from "~/app/hooks/settings.js";
import { createTitle, mergeMeta } from "~/app/utility.js";
import { flashcardWordListLister } from "~/main/client/flashcard-word-list-lister.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Flashcards") }]);

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

export default (): JSX.Element => {
  const settings = useSettings();
  const iterable = useMemo(() => flashcardWordListLister.list(), []);
  const { done, loading, next, value: lists } = useFlatAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <main className={styles.container}>
      <Title>Flashcards</Title>
      <Section title="From word lists">
        {settings.loading.signedIn ? (
          <Loading />
        ) : settings.signedIn ? (
          <>
            {!!lists?.length && (
              <WordListList>
                {lists.map((list) => (
                  <li key={list.id}>
                    <WordListLink
                      list={list}
                      to={`/flashcard/list/${list.id}`}
                    />
                  </li>
                ))}
              </WordListList>
            )}
            {lists?.length === 0 && <NoWordListMessage />}
            {!done && <Loading ref={ref} />}
          </>
        ) : (
          <SignInRequiredMessage feature="word lists" />
        )}
      </Section>
    </main>
  );
};
