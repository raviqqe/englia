"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MdDriveFileRenameOutline } from "react-icons/md";
import useInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./WordList.module.scss";
import {
  Button,
  CloseIcon,
  DeleteIcon,
  FlatButton,
  LinkWordPill,
  Loading,
  MenuBox,
  Message,
  ThreeDotMenu,
  WordPillSet,
} from "@/app/components";
import { WordPill } from "@/app/components/WordPill";
import { useApplication, useAsyncIterable, useMemoRetry } from "@/app/hooks";
import { type IWordList } from "@/domain";

interface IProps {
  list: IWordList;
  onRename?: () => void;
}

export const WordList = ({ list, onRename }: IProps): JSX.Element => {
  const application = useApplication();
  const [iterable, retry] = useMemoRetry(
    () => application?.wordListRepository.listWords(list.id),
    [application, list.id]
  );
  const { value: words, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [deletingWords, setDeletingWords] = useState(false);
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>{list.name}</h2>
        {deletingWords ? (
          <Button onClick={() => setDeletingWords(false)}>Done</Button>
        ) : (
          <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
            <MenuBox onMouseLeave={() => setMenuOpen(false)}>
              <FlatButton
                icon={<MdDriveFileRenameOutline />}
                onClick={async () => {
                  const name = window.prompt("List name?");

                  if (!name) {
                    setMenuOpen(false);
                    return;
                  }

                  await application?.wordListRepository.update(list.id, {
                    name,
                  });
                  setMenuOpen(false);
                  onRename?.();
                }}
              >
                Rename
              </FlatButton>
              <FlatButton
                icon={<DeleteIcon />}
                onClick={() => {
                  setMenuOpen(false);
                  setDeletingWords(true);
                }}
              >
                Delete words
              </FlatButton>
              <FlatButton
                icon={<DeleteIcon />}
                onClick={async () => {
                  if (
                    !application ||
                    !window.confirm("Are you sure to delete this list?")
                  ) {
                    setMenuOpen(false);
                    return;
                  }

                  await application.wordListRepository.delete(list.id);
                  setMenuOpen(false);
                  router.push("/lists");
                }}
                theme="dangerous"
              >
                Delete list
              </FlatButton>
              <FlatButton
                icon={<CloseIcon />}
                onClick={() => setMenuOpen(false)}
                theme="secondary"
              >
                Close
              </FlatButton>
            </MenuBox>
          </ThreeDotMenu>
        )}
      </div>
      {!words ? null : words.length ? (
        <WordPillSet>
          {words.map((word) =>
            deletingWords ? (
              <WordPill
                icon={<DeleteIcon />}
                key={word}
                onClick={async () => {
                  await application?.wordListRepository.deleteWord(
                    list.id,
                    word
                  );
                  retry();
                }}
                word={word}
              />
            ) : (
              <LinkWordPill key={word} word={word} />
            )
          )}
        </WordPillSet>
      ) : (
        <Message>No word is in this list.</Message>
      )}
      {!done && <Loading ref={ref} />}
    </div>
  );
};
