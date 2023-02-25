"use client";

import { Loading } from "@/app/components";
import { useApplication, useAsyncIterable } from "@/app/hooks";
import { IWordList } from "@/domain";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import { WordLink } from "../history/WordLink";
import styles from "./WordList.module.scss";

interface IProps {
  list: IWordList;
}

export const WordList = ({ list }: IProps): JSX.Element => {
  const application = useApplication();
  const { value: iterable } = useAsync(
    async () => application?.wordListRepository.listWords(list.id),
    [application]
  );
  const { value: words, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{list.name}</h2>
      <div className={styles.words}>
        {(words ?? []).map((word) => (
          <WordLink word={word} />
        ))}
        {!done && <Loading ref={ref} />}
      </div>
    </div>
  );
};
