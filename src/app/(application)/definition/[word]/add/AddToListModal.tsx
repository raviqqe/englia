"use client";

import { defaultImport } from "default-import";
import { Suspense, SuspenseList, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.scss";
import { CloseButton } from "./CloseButton.jsx";
import { WordListCheckBox } from "./WordListCheckBox.jsx";
import { Dialog, Loading, NoWordListMessage, Title } from "@/app/components.js";
import { useFlatAsyncIterable } from "@/app/hooks.js";
import { wordListLister } from "@/main/client.js";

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
        <SuspenseList revealOrder="forwards" tail="collapsed">
          {(lists ?? []).map((list) => (
            <Suspense fallback={<Loading />} key={list.id}>
              <WordListCheckBox list={list} word={word} />
            </Suspense>
          ))}
        </SuspenseList>
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
    </Dialog>
  );
};
