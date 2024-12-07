import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { useMemoRetry } from "@raviqqe/react-hooks";
import { defaultImport } from "default-import";
import { type JSX, useState } from "react";
import { MdDriveFileRenameOutline } from "react-icons/md";
import defaultUseInfiniteScroll from "react-infinite-scroll-hook";
import { useNavigate } from "react-router";
import { Button } from "../Button.js";
import { FlatButton } from "../FlatButton.js";
import { Loading } from "../Loading.js";
import { MenuBox } from "../MenuBox.js";
import { Message } from "../Message.js";
import { ThreeDotMenu } from "../ThreeDotMenu.js";
import { WordPillButton } from "../WordPillButton.js";
import { WordPillLink } from "../WordPillLink.js";
import { WordPillList } from "../WordPillList.js";
import { CloseIcon } from "../icons/CloseIcon.js";
import { DeleteIcon } from "../icons/DeleteIcon.js";
import styles from "./WordList.module.css";
import { useFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { useFake } from "~/app/hooks/fake.js";
import { wordListRepository } from "~/main/client/word-list-repository.js";
import { wordListUpdater } from "~/main/client/word-list-updater.js";
import { wordListWordLister } from "~/main/client/word-list-word-lister.js";
import { PreviewFlatButton } from "../PreviewFlatButton.js";
import { useLocalStorage } from "react-use";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "./WordDefinitionPreview.js";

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
  const { done, loading, next, value } = useFlatAsyncIterable(iterable);
  const [ref] = useInfiniteScroll({
    hasNextPage: !done,
    loading,
    onLoadMore: next,
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview = false, setPreview] = useLocalStorage(
    "word-list-preview",
    false,
  );
  const [deletingWords, setDeletingWords] = useState(false);
  const navigate = useNavigate();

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
              <PreviewFlatButton preview={preview} onChange={setPreview} />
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
                  await navigate("/list");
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
      {!words ? null : !words.length ? (
        <Message>No word is in this list.</Message>
      ) : deletingWords ? (
        <WordPillList>
          {words.map((word) => (
            <WordPillButton
              icon={<DeleteIcon />}
              key={word}
              onClick={async () => {
                await wordListRepository.deleteWord(list.id, word);
                retry();
              }}
              word={word}
            />
          ))}
        </WordPillList>
      ) : preview ? (
        <WordDefinitionPreviewList>
          {words.map((word) => (
            <WordDefinitionPreview key={word} word={word} />
          ))}
        </WordDefinitionPreviewList>
      ) : (
        <WordPillList>
          {words.map((word) => (
            <WordPillLink key={word} word={word} />
          ))}
        </WordPillList>
      )}
      {!done && <Loading ref={ref} />}
    </div>
  );
};
