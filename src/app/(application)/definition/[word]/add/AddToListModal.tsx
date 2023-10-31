"use client";

import { defaultImport } from "default-import";
import { Suspense, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.scss";
import { CloseButton } from "./CloseButton.jsx";
import { WordListCheckBox } from "./WordListCheckBox.jsx";
import { useFlatAsyncIterable } from "@/app/hooks/async-iterable.js";
import { wordListLister } from "@/main/client/word-list-lister.js";
import { Dialog } from "@/app/components/Dialog.jsx";
import { Title } from "@/app/components/Title.jsx";
import { Loading } from "@/app/components/Loading.jsx";
import { NoWordListMessage } from "@/app/components/NoWordListMessage.jsx";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface Props {
  word: string;
}

export const AddToListModal = ({ word }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useFlatAsyncIterable(iterable);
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
