import classNames from "classnames";
import { type ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./WordDefinitionPreviewContent.module.scss";
import {
  buildAntonymLinkTitle,
  buildAntonymUrl,
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "~/app/utility.js";

export interface Props {
  className?: string;
  word: string;
  partsOfSpeech: ReactNode;
  description: ReactNode;
  synonymLinkDisabled?: boolean;
  antonymLinkDisabled?: boolean;
}

export const WordDefinitionPreviewContent = ({
  className,
  word,
  partsOfSpeech,
  description,
  synonymLinkDisabled,
  antonymLinkDisabled,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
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
