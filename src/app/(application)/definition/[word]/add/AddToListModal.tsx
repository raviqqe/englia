"use client";

import { useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.scss";
import { CloseButton } from "./CloseButton";
import { WordListCheckBox } from "./WordListCheckBox";
import {
  ButtonGroup,
  Loading,
  NoWordListMessage,
  Title,
} from "@/app/components";
import { useAsyncIterable } from "@/app/hooks";
import { wordListLister } from "@/main/client";

interface Props {
  word: string;
}

export const AddToListModal = ({ word }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <dialog className={styles.container}>
      <Title>Add to Word Lists</Title>
      <div className={styles.lists}>
        {(lists ?? []).map((list) => (
          <WordListCheckBox key={list.id} list={list} word={word} />
        ))}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
      <ButtonGroup>
        <CloseButton />
      </ButtonGroup>
    </dialog>
  );
};
