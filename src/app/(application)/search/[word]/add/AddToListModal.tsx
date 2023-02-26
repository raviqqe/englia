"use client";

import styles from "./AddToListModal.module.scss";
import { Loading, Title } from "@/app/components";
import { CancelButton } from "./CancelButton";
import { AddButton } from "./AddButton";
import { useState } from "react";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { useApplication, useAsyncIterable } from "@/app/hooks";
import { WordListCheckBox } from "./WordListCheckBox";
import { ButtonGroup } from "@/app/components/ButtonGroup";

interface IProps {
  word: string;
}

export const AddToListModal = ({ word }: IProps): JSX.Element => {
  const application = useApplication();
  const { value: iterable } = useAsync(
    async () => application?.wordListRepository.list(),
    [application]
  );
  const { value: lists, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  const [listIds, setListIds] = useState<string[]>([]);

  return (
    <main className={styles.container}>
      <Title>Add to lists</Title>
      <div className={styles.lists}>
        {(lists ?? []).map((list) => (
          <WordListCheckBox
            list={list}
            checked={listIds.includes(list.id)}
            onChange={(checked) => {
              setListIds(() =>
                checked
                  ? [list.id, ...listIds]
                  : listIds.filter((listId) => listId !== list.id)
              );
            }}
          />
        ))}
        {!done && <Loading ref={ref} />}
      </div>
      <ButtonGroup>
        <CancelButton />
        <AddButton disabled={!listIds.length} listIds={listIds} word={word} />
      </ButtonGroup>
    </main>
  );
};
