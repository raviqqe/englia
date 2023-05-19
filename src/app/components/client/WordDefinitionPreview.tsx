"use client";

import { useRouter } from "next/navigation";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { FlatButton } from "../FlatButton";
import { Loading } from "../Loading";
import { MenuBox } from "../MenuBox";
import { Message } from "../Message";
import { ThreeDotMenu } from "../ThreeDotMenu";
import { WordPillButton } from "../WordPillButton";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { CloseIcon, DeleteIcon } from "../icons";
import styles from "./WordList.module.scss";
import { wordListRepository, wordListUpdater } from "@/main/client";
import { useAsync } from "react-use";

interface Props {
  word: string;
}

export const WordDefinitionPreview = ({ word }: Props): JSX.Element => {
  const { value } = useAsync(async () => foo);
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
      </div>
      {!words ? null : words.length ? (
        <WordPillSet>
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
