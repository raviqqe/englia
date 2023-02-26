"use client";

import {
  CloseIcon,
  DeleteIcon,
  FlatButton,
  Loading,
  MenuBox,
  Message,
  ThreeDotMenu,
  WordLinkSet,
} from "@/app/components";
import { useApplication, useAsyncIterable } from "@/app/hooks";
import { IWordList } from "@/domain";
import { useState } from "react";
import { MdDriveFileRenameOutline } from "react-icons/md";
import useInfiniteScroll from "react-infinite-scroll-hook";
import { useAsync } from "react-use";
import styles from "./WordList.module.scss";

interface IProps {
  list: IWordList;
  onChange?: () => void;
}

export const WordList = ({ list, onChange }: IProps): JSX.Element => {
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>{list.name}</h2>
        <ThreeDotMenu open={menuOpen} onOpen={() => setMenuOpen(true)}>
          <MenuBox onMouseLeave={() => setMenuOpen(false)}>
            <FlatButton
              icon={<MdDriveFileRenameOutline />}
              onClick={async () => {
                const name = window.prompt("List name?");

                if (!name) {
                  return;
                }

                await application?.wordListRepository.update(list.id, { name });
                setMenuOpen(false);
                onChange?.();
              }}
            >
              Rename
            </FlatButton>
            <FlatButton
              icon={<DeleteIcon />}
              onClick={async () => {
                await application?.wordListRepository.delete(list.id);
                setMenuOpen(false);
                onChange?.();
              }}
            >
              Delete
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
      </div>
      {!words ? null : words.length ? (
        <div className={styles.words}>
          <WordLinkSet words={words ?? []} />
        </div>
      ) : (
        <Message>No word is in this list.</Message>
      )}
      {!done && <Loading ref={ref} />}
    </div>
  );
};
