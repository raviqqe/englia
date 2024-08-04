import { type WordList } from "@dictionary/domain";
import { Link } from "@remix-run/react";
import classNames from "classnames";
import { memo, useMemo } from "react";
import { LoadingText } from "../LoadingText.js";
import styles from "./WordListLink.module.scss";
import { useAutomaticFlatAsyncIterable } from "~/app/hooks/async-iterable.js";
import { wordListWordLister } from "~/main/client/word-list-word-lister.js";
import { slice } from "@raviqqe/loscore/async";

const limit = 20;

interface Props {
  className?: string;
  list: WordList;
  to: string;
}

export const WordListLink = memo(
  ({ className, list, to }: Props): JSX.Element => {
    const iterable = useMemo(
      () => slice(wordListWordLister.list(list.id), 0, limit),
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
