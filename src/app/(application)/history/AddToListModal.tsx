"use client";

import { defaultImport } from "default-import";
import { useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.scss";
import { CloseIconButton } from "@/app/components/CloseIconButton.jsx";
import { Dialog } from "@/app/components/Dialog.jsx";
import { Loading } from "@/app/components/Loading.jsx";
import { NoWordListMessage } from "@/app/components/NoWordListMessage.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordListList } from "@/app/components/WordListList.jsx";
import { WordListLink } from "@/app/components/client/WordListLink.jsx";
import { useFlatAsyncIterable } from "@/app/hooks/async-iterable.js";
import { wordListLister } from "@/main/client/word-list-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface Props {
  onClose: () => void;
}

export const AddToListModal = ({ onClose }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { value: lists, done, next, loading } = useFlatAsyncIterable(iterable);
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
      <div className={styles.content}>
        {!!lists?.length && (
          <WordListList>
            {lists.map((list) => (
              <li key={list.id}>
                <WordListLink
                  href={`/history/add-to-list/${list.id}`}
                  list={list}
                />
              </li>
            ))}
          </WordListList>
        )}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
    </Dialog>
  );
};
