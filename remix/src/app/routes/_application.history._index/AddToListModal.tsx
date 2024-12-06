import { defaultImport } from "default-import";
import { type JSX, useMemo } from "react";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./AddToListModal.module.css";
import { CloseIconButton } from "~/app/components/CloseIconButton.js";
import { Dialog } from "~/app/components/Dialog.js";
import { Loading } from "~/app/components/Loading.js";
import { NoWordListMessage } from "~/app/components/NoWordListMessage.js";
import { Title } from "~/app/components/Title.js";
import { WordListList } from "~/app/components/WordListList.js";
import { WordListLink } from "~/app/components/client/WordListLink.js";
import { useFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { wordListLister } from "~/main/client/word-list-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface Props {
  onClose: () => void;
}

export const AddToListModal = ({ onClose }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { done, loading, next, value: lists } = useFlatAsyncIterable(iterable);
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
                  list={list}
                  to={`/history/add-to-list/${list.id}`}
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
