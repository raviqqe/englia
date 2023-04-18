"use client";

import { useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.scss";
import { CloseButton } from "./CloseButton";
import { WordListCheckBox } from "./WordListCheckBox";
import { Dialog, Loading, NoWordListMessage, Title } from "@/app/components";
import { useChunkedAsyncIterable } from "@/app/hooks";
import { wordListLister } from "@/main/client";

interface Props {
  word: string;
}

export const AddToListModal = ({ word }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const {
    value: lists,
    done,
    next,
    loading,
  } = useChunkedAsyncIterable(iterable);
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
        {(lists ?? []).map((list) => (
          <WordListCheckBox key={list.id} list={list} word={word} />
        ))}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
    </Dialog>
  );
};
