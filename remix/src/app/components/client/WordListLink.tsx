import { type WordList } from "@dictionary/domain";
import { filter, slice } from "@raviqqe/loscore/async";
import classNames from "classnames";
import { type JSX, memo, useMemo } from "react";
import { Link } from "react-router";
import { LoadingText } from "../LoadingText.js";
import styles from "./WordListLink.module.css";
import { useAutomaticFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { wordListWordLister } from "~/main/client/word-list-word-lister.js";

interface Props {
  className?: string;
  list: WordList;
  to: string;
}

export const WordListLink = memo(
  ({ className, list, to }: Props): JSX.Element => {
    const iterable = useMemo(
      () =>
        slice(
          filter(wordListWordLister.list(list.id), (words) => words.length),
          0,
          1,
        ),
      [list.id],
    );
    const { value: words } = useAutomaticFlatAsyncIterable(iterable);

    return (
      <Link
        className={classNames(styles.container, className)}
        prefetch="viewport"
        to={to}
      >
        <h2 className={styles.title}>{list.name}</h2>
        {!words ? (
          <LoadingText />
        ) : (
          <div className={styles.words}>
            {words.length ? words.join(", ") : "No word is in this list."}
          </div>
        )}
      </Link>
    );
  },
);
WordListLink.displayName = "WordListLink";
