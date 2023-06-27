import { type ReactNode } from "react";
import { Link } from "./Link.jsx";
import styles from "./WordDefinitionPreview.module.scss";
import { buildDefinitionUrl, buildSynonymUrl } from "@/app/utility.js";

interface Props {
  word: string;
  partsOfSpeech: ReactNode;
  description: ReactNode;
  intensity?: number;
  prefetch?: boolean;
  synonymLinkDisabled?: boolean;
}

export const WordDefinitionPreview = ({
  word,
  partsOfSpeech,
  description,
  prefetch,
  synonymLinkDisabled,
}: Props): JSX.Element => (
  <div className={styles.container}>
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
    </div>
  </div>
);
