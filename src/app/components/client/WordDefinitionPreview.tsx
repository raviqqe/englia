"use client";

import { clamp } from "lodash-unified";
import { Suspense, use, cache } from "react";
import { Link } from "../Link";
import { LoadingText } from "../LoadingText";
import styles from "./WordDefinitionPreview.module.scss";
import { buildDefinitionUrl, buildSynonymUrl } from "@/app/utilities";
import { internalApiClient } from "@/main/client";

const findDefinition = cache((word: string) =>
  internalApiClient.findSimpleWordDefinition(word)
);

const Definition = ({ word }: { word: string }): JSX.Element => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>{use(findDefinition(word)).definition}</>
);

interface Props {
  word: string;
  intensity?: number;
}

export const WordDefinitionPreview = ({
  word,
  intensity,
}: Props): JSX.Element => (
  <div
    className={styles.container}
    style={
      intensity
        ? {
            boxShadow: `inset 0 0 ${clamp(
              intensity,
              0,
              1
            )}rem var(--primary-color)`,
          }
        : {}
    }
  >
    <h2 className={styles.title}>{word}</h2>
    <div className={styles.definition}>
      <Suspense fallback={<LoadingText />}>
        <Definition word={word} />
      </Suspense>
    </div>
    <div className={styles.links}>
      <Link href={buildDefinitionUrl(word)}>Definition</Link>・
      <Link href={buildSynonymUrl(word)}>Synonyms</Link>
    </div>
  </div>
);
