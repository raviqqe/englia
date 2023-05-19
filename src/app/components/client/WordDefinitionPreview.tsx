"use client";

import { Suspense, use } from "react";
import { LoadingText } from "../LoadingText";
import styles from "./WordDefinitionPreview.module.scss";
import { internalApiClient } from "@/main/client";
import { Link } from "../Link";
import { buildDefinitionUrl, buildSynonymUrl } from "@/app/utilities";

const Definition = ({ word }: { word: string }): JSX.Element => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>{use(internalApiClient.findSimpleWordDefinition(word)).definition}</>
);

interface Props {
  word: string;
}

export const WordDefinitionPreview = ({ word }: Props): JSX.Element => (
  <div className={styles.container}>
    <h2 className={styles.title}>{word}</h2>
    <div className={styles.definition}>
      <Suspense fallback={<LoadingText />}>
        <Definition word={word} />
      </Suspense>
    </div>
    <div className={styles.links}>
      <Link href={buildDefinitionUrl(word)}>Definition</Link>
      <Link href={buildSynonymUrl(word)}>Synonyms</Link>
    </div>
  </div>
);
