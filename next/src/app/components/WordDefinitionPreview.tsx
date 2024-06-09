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

const Content = ({
  word,
  partsOfSpeech,
  description,
  synonymLinkDisabled,
  antonymLinkDisabled,
}: Props): JSX.Element => (
  <>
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
  </>
);

// TODO Consider separating a `FoldableWordDefinitionPreview` component.
export const WordDefinitionPreview = ({
  className,
  foldable,
  title,
  ...rest
}: Props): JSX.Element =>
  foldable ? (
    <details className={classes("container", className)} open>
      {title && <summary className={styles.summary}>{title}</summary>}
      <div className={classes("content", { details: true })}>
        <Content {...rest} />
      </div>
    </details>
  ) : (
    <div className={classes("container", className)}>
      {title}
      <Content {...rest} />
    </div>
  );
