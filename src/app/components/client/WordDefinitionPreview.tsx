"use client";

import styles from "./WordDefinitionPreview.module.scss";
import { internalApiClient } from "@/main/client";
import { LinkedText } from "../LinkedText";
import { Suspense, use } from "react";
import { LoadingText } from "../LoadingText";
import { Card } from "../Card";

const Definition = ({ word }: { word: string }): JSX.Element => {
  const { definition } = use(internalApiClient.findSimpleWordDefinition(word));

  return <LinkedText>{definition}</LinkedText>;
};

interface Props {
  word: string;
}

export const WordDefinitionPreview = ({ word }: Props): JSX.Element => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{word}</h2>
      <Suspense fallback={<LoadingText />}>
        <Definition word={word} />
      </Suspense>
      <div className={styles.links}></div>
    </div>
  );
};
