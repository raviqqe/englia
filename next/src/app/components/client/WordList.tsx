"use client";

import * as configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { defaultImport } from "default-import";
import { useRouter } from "next/navigation.js";
import { useState } from "react";
import { MdDriveFileRenameOutline } from "react-icons/md";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { Button } from "../Button.jsx";
import { FlatButton } from "../FlatButton.jsx";
import { Loading } from "../Loading.jsx";
import { MenuBox } from "../MenuBox.jsx";
import { Message } from "../Message.jsx";
import { ThreeDotMenu } from "../ThreeDotMenu.jsx";
import { WordPillButton } from "../WordPillButton.jsx";
import { WordPillLink } from "../WordPillLink.jsx";
import { WordPillList } from "../WordPillList.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { DeleteIcon } from "../icons/DeleteIcon.jsx";
import styles from "./WordList.module.css";
import { useFlatAsyncIterable } from "@/app/hooks/async-iterable.js";
import { useFake } from "@/app/hooks/fake.js";
import { useMemoRetry } from "@/app/hooks/memo-retry.js";
import { wordListRepository } from "@/main/client/word-list-repository.js";
import { wordListUpdater } from "@/main/client/word-list-updater.js";
import { wordListWordLister } from "@/main/client/word-list-word-lister.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface Props {
  list: domain.WordList;
  onRename?: () => void;
}

export const WordList = ({ list, onRename }: Props): JSX.Element => {
  const [iterable, retry] = useMemoRetry(
    () => wordListWordLister.list(list.id),
    [list.id],
  );
  const { value, done, next, loading } = useFlatAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [deletingWords, setDeletingWords] = useState(false);
  const router = useRouter();

  const fake = useFake();
  const words = fake ? configuration.fake.words : value;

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

                  await wordListUpdater.update(list.id, {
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
                  if (!window.confirm("Are you sure to delete this list?")) {
                    setMenuOpen(false);
                    return;
                  }

                  await wordListRepository.delete(list.id);
                  setMenuOpen(false);
                  router.push("/list");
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
        <WordPillList>
          {words.map((word) =>
            deletingWords ? (
              <WordPillButton
                icon={<DeleteIcon />}
                key={word}
                onClick={async () => {
                  await wordListRepository.deleteWord(list.id, word);
                  retry();
                }}
                word={word}
              />
            ) : (
              <WordPillLink key={word} word={word} />
            ),
          )}
        </WordPillList>
      ) : (
        <Message>No word is in this list.</Message>
      )}
      {!done && <Loading ref={ref} />}
    </div>
  );
};
