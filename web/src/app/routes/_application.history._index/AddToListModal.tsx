import { useFlatAsyncIterable, useInfiniteScroll } from "@raviqqe/react-hooks";
import { type JSX, useMemo, useRef } from "react";
import { CloseIconButton } from "~/app/components/CloseIconButton.js";
import { WordListLink } from "~/app/components/client/WordListLink.js";
import { Dialog } from "~/app/components/Dialog.js";
import { Loading } from "~/app/components/Loading.js";
import { NoWordListMessage } from "~/app/components/NoWordListMessage.js";
import { Title } from "~/app/components/Title.js";
import { WordListList } from "~/app/components/WordListList.js";
import { wordListLister } from "~/main/client/word-list-lister.js";
import styles from "./AddToListModal.module.css";

interface Props {
  onClose: () => void;
}

export const AddToListModal = ({ onClose }: Props): JSX.Element => {
  const iterable = useMemo(() => wordListLister.list(), []);
  const { done, next, value: lists } = useFlatAsyncIterable(iterable);
  const ref = useRef(null);
  useInfiniteScroll(ref, next);

  return (
    <Dialog className={styles.root}>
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
