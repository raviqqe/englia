"use client";

import { defaultImport } from "default-import";
import { useRouter } from "next/navigation.js";
import { useMemo, useState } from "react";
import { MdDriveFileRenameOutline } from "react-icons/md/index.js";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import styles from "./WordList.module.scss";
import {
  CloseIcon,
  DeleteIcon,
  FlatButton,
  Loading,
  MenuBox,
  Message,
  ThreeDotMenu,
  WordLinkSet,
} from "@/app/components/index.js";
import { useApplication, useAsyncIterable } from "@/app/hooks/index.js";
import { type IWordList } from "@/domain/index.js";

const useInfiniteScroll = defaultImport(defaultUseInfiniteScroll);

interface IProps {
  list: IWordList;
  onChange?: () => void;
}

export const WordList = ({ list, onChange }: IProps): JSX.Element => {
  const application = useApplication();
  const iterable = useMemo(
    () => application?.wordListRepository.listWords(list.id),
    [application]
  );
  const { value: words, done, next, loading } = useAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>{list.name}</h2>
        <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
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
                if (
                  !application ||
                  !window.confirm("Are you sure to delete this list?")
                ) {
                  return;
                }

                await application.wordListRepository.delete(list.id);
                setMenuOpen(false);
                router.push("/lists");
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
        <WordLinkSet words={words} />
      ) : (
        <Message>No word is in this list.</Message>
      )}
      {!done && <Loading ref={ref} />}
    </div>
  );
};
