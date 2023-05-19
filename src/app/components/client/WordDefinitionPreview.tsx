"use client";

import { Suspense, use } from "react";
import { LinkedText } from "../LinkedText";
import { LoadingText } from "../LoadingText";
import styles from "./WordDefinitionPreview.module.scss";
import { internalApiClient } from "@/main/client";

const Definition = ({ word }: { word: string }): JSX.Element => {
  const { definition } = use(internalApiClient.findSimpleWordDefinition(word));

  return <LinkedText>{definition}</LinkedText>;
};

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
    <div className={styles.links}></div>
  </div>
);
