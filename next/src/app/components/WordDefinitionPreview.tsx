import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./WordDefinitionPreview.module.css";
import {
  buildAntonymLinkTitle,
  buildAntonymUrl,
  buildDefinitionLinkTitle,
  buildDefinitionUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "@/app/utility.js";

const classes = classNames.bind(styles);

export interface Props {
  className?: string;
  foldable?: boolean;
  word: string;
  partsOfSpeech: ReactNode;
  description: ReactNode;
  synonymLinkDisabled?: boolean;
  antonymLinkDisabled?: boolean;
  title?: ReactNode;
}

export const WordDefinitionPreview = ({
  className,
  word,
  partsOfSpeech,
  description,
  synonymLinkDisabled,
  antonymLinkDisabled,
  title,
}: Props): JSX.Element => (
  <details className={classes("container", className)}>
    <summary>{title}</summary>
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
  </details>
);
