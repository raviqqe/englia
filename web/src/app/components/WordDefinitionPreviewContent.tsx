import classNames from "classnames";
import type { JSX, ReactNode } from "react";
import {
  buildAntonymLinkTitle,
  buildAntonymUrl,
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "~/app/utility.js";
import { Link } from "./Link.js";
import styles from "./WordDefinitionPreviewContent.module.css";

export interface Props {
  antonymLinkDisabled?: boolean;
  className?: string;
  description: ReactNode;
  partsOfSpeech: ReactNode;
  synonymLinkDisabled?: boolean;
  word: string;
}

export const WordDefinitionPreviewContent = ({
  antonymLinkDisabled,
  className,
  description,
  partsOfSpeech,
  synonymLinkDisabled,
  word,
}: Props): JSX.Element => (
  <div className={classNames(styles.root, className)}>
    <h2 className={styles.title}>{word}</h2>
    <div className={styles.definition}>
      <div>{partsOfSpeech}</div>
      {description}
    </div>
    <div className={styles.links}>
      <Link
        title={buildDefinitionLinkTitle(word)}
        to={buildDefinitionUrl(word)}
      >
        Definition
      </Link>
      {!synonymLinkDisabled && (
        <>
          ・
          <Link title={buildSynonymLinkTitle(word)} to={buildSynonymUrl(word)}>
            Synonyms
          </Link>
        </>
      )}
      {!antonymLinkDisabled && (
        <>
          ・
          <Link title={buildAntonymLinkTitle(word)} to={buildAntonymUrl(word)}>
            Antonyms
          </Link>
        </>
      )}
    </div>
  </div>
);
