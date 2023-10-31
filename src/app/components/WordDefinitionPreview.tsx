import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./WordDefinitionPreview.module.scss";
import {
  buildAntonymUrl,
  buildDefinitionUrl,
  buildSynonymUrl,
} from "@/app/utility.js";

const classes = classNames.bind(styles);

export interface Props {
  className?: string;
  word: string;
  partsOfSpeech: ReactNode;
  description: ReactNode;
  descriptionFull?: boolean;
  prefetch?: boolean;
  synonymLinkDisabled?: boolean;
  antonymLinkDisabled?: boolean;
  title?: ReactNode;
}

export const WordDefinitionPreview = ({
  className,
  word,
  partsOfSpeech,
  description,
  descriptionFull,
  prefetch,
  synonymLinkDisabled,
  antonymLinkDisabled,
  title,
}: Props): JSX.Element => (
  <div className={classes("container", className)}>
    {title}
    <h2 className={styles.title}>{word}</h2>
    <div className={styles.definition}>
      <div>{partsOfSpeech}</div>
      <div className={classes("description", { full: descriptionFull })}>
        {description}
      </div>
    </div>
    <div className={styles.links}>
      <Link href={buildDefinitionUrl(word)} prefetch={prefetch}>
        Definition
      </Link>
      {!synonymLinkDisabled && (
        <>
          ・
          <Link href={buildSynonymUrl(word)} prefetch={prefetch}>
            Synonyms
          </Link>
        </>
      )}
      {!antonymLinkDisabled && (
        <>
          ・
          <Link href={buildAntonymUrl(word)} prefetch={prefetch}>
            Antonyms
          </Link>
        </>
      )}
    </div>
  </div>
);
