"use client";

import { defaultImport } from "default-import";
import { useMemo, useState } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { AddButton } from "./AddButton.js";
import styles from "./AddToListModal.module.scss";
import { CancelButton } from "./CancelButton.js";
import { WordListCheckBox } from "./WordListCheckBox.js";
import { ButtonGroup } from "@/app/components/ButtonGroup.js";
import { Loading, NoWordListMessage, Title } from "@/app/components/index.js";
import { useApplication, useAsyncIterable } from "@/app/hooks/index.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface IProps {
  word: string;
}

export const AddToListModal = ({ word }: IProps): JSX.Element => {
  const application = useApplication();
  const iterable = useMemo(
    () => application?.wordListRepository.list(),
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
      <Title>Add to Word Lists</Title>
      <div className={styles.lists}>
        {(lists ?? []).map((list) => (
          <WordListCheckBox
            checked={listIds.includes(list.id)}
            key={list.id}
            list={list}
            onChange={(checked) => {
              setListIds(() =>
                checked
                  ? [list.id, ...listIds]
                  : listIds.filter((listId) => listId !== list.id)
              );
            }}
          />
        ))}
        {lists?.length === 0 && <NoWordListMessage />}
        {!done && <Loading ref={ref} />}
      </div>
      <ButtonGroup>
        <CancelButton />
        <AddButton disabled={!listIds.length} listIds={listIds} word={word} />
      </ButtonGroup>
    </main>
  );
};
