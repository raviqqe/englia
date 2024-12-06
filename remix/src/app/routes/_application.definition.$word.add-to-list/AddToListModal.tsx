import { defaultImport } from "default-import";
import { type JSX, Suspense, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.css";
import { CloseButton } from "./CloseButton.js";
import { WordListCheckBox } from "./WordListCheckBox.js";
import { Dialog } from "~/app/components/Dialog.js";
import { Loading } from "~/app/components/Loading.js";
import { NoWordListMessage } from "~/app/components/NoWordListMessage.js";
import { Title } from "~/app/components/Title.js";
import { useFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { wordListLister } from "~/main/client/word-list-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface Props {
  word: string;
}

export const AddToListModal = ({ word }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { done, loading, next, value: lists } = useFlatAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <Dialog>
      <div className={styles.header}>
        <Title>Add to Word Lists</Title>
        <CloseButton />
      </div>
      <div className={styles.lists}>
        {/* TODO Use SuspenseList. */}
        {(lists ?? []).map((list) => (
          <Suspense fallback={<Loading />} key={list.id}>
            <WordListCheckBox list={list} word={word} />
          </Suspense>
        ))}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
    </Dialog>
  );
};
