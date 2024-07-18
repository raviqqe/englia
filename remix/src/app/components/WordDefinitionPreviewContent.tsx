import classNames from "classnames";
import { type ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./WordDefinitionPreviewContent.module.css";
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
        href={buildDefinitionUrl(word)}
        title={buildDefinitionLinkTitle(word)}
      >
        Definition
      </Link>
      {!synonymLinkDisabled && (
        <>
          ・
          <Link
            href={buildSynonymUrl(word)}
            title={buildSynonymLinkTitle(word)}
          >
            Synonyms
          </Link>
        </>
      )}
      {!antonymLinkDisabled && (
        <>
          ・
          <Link
            href={buildAntonymUrl(word)}
            title={buildAntonymLinkTitle(word)}
          >
            Antonyms
          </Link>
        </>
      )}
    </div>
  </div>
);
