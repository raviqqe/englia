"use client";

import { CancelButton, NoWordListMessage, Title } from "@/app/components";
import styles from "./AddToListModal.module.scss";
import { wordListLister } from "@/main/client";
import { useMemo } from "react";
import { useAsyncIterable } from "@/app/hooks";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { WordListCheckBox } from "../definition/[word]/add/WordListCheckBox";
import Loading from "../flashcard/list/[id]/word/loading";

interface Props {
  onClose: () => void;
}

export const AddToListModal = ({ onClose }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <dialog className={styles.container} open>
      <Title>Add to List</Title>
      <div className={styles.lists}>
        {(lists ?? []).map((list) => (
          <WordListRadioButton
            key={list.id}
            list={list}
            onChange={(checked) => {
              // TODO
            }}
          />
        ))}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
      <CancelButton onClick={onClose} />
    </dialog>
  );
};
