"use client";

import { Loading } from "../Loading";
import styles from "./WordList.module.scss";
import { internalApiClient } from "@/main/client";
import { useAsync } from "react-use";
import { LinkedText } from "../LinkedText";
import { use } from "react";

interface Props {
  word: string;
}

export const WordDefinitionPreview = ({ word }: Props): JSX.Element => {
  const { value } = use(internalApiClient.findSimpleWordDefinition(word));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>{word}</h2>
      </div>
      {value ? <LinkedText>{value.definition}</LinkedText> : <Loading />}
      <div className={styles.links}></div>
    </div>
  );
};
