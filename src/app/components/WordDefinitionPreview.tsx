import { type ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./WordDefinitionPreview.module.scss";
import {
  buildAntonymUrl,
  buildDefinitionUrl,
  buildSynonymUrl,
} from "@/app/utility.js";

export interface Props {
  word: string;
  partsOfSpeech: ReactNode;
  description: ReactNode;
  intensity?: number;
  prefetch?: boolean;
  synonymLinkDisabled?: boolean;
  antonymLinkDisabled?: boolean;
  title?: ReactNode;
}

export const WordDefinitionPreview = ({
  word,
  partsOfSpeech,
  description,
  prefetch,
  synonymLinkDisabled,
  antonymLinkDisabled,
  title,
}: Props): JSX.Element => (
  <div className={styles.container}>
    {title}
    <h2 className={styles.title}>{word}</h2>
    <div className={styles.definition}>
      <div>{partsOfSpeech}</div>
      <div className={styles.description}>{description}</div>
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
