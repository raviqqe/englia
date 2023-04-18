"use client";

import { useMemo } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.scss";
import {
  CloseIconButton,
  Dialog,
  Link,
  Loading,
  NoWordListMessage,
  Title,
} from "@/app/components";
import { useChunkedAsyncIterable } from "@/app/hooks";
import { wordListLister } from "@/main/client";

interface Props {
  onClose: () => void;
}

export const AddToListModal = ({ onClose }: Props): JSX.Element => {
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
    <Dialog className={styles.container}>
      <div className={styles.header}>
        <Title>Add to Word List</Title>
        <CloseIconButton onClick={onClose} />
      </div>
      <div className={styles.lists}>
        {(lists ?? []).map((list) => (
          <Link href={`/history/add-to-list/${list.id}`} key={list.id}>
            {list.name}
          </Link>
        ))}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
    </Dialog>
  );
};
