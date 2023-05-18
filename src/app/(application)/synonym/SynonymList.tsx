"use client";

import { useState } from "react";
import styles from "./SynonymList.module.scss.js";
import {
  AiLoading,
  Loading,
  SignInRequiredMessage,
  WordPillLink,
  WordPillSet,
} from "@/app/components.js";
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks.js";
import { type Synonym } from "@/domain.js";

export const SynonymList = (): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const [iterable] = useState<AsyncIterable<Synonym> | undefined>();
  const { value: synonyms } = useAutomaticAsyncIterable(iterable);

  return loading.signedIn ? (
    <Loading />
  ) : signedIn ? (
    <div className={styles.container}>
      {synonyms?.length ? (
        <WordPillSet>
          {synonyms.map(({ word }) => (
            <WordPillLink key={word} word={word} />
          ))}
        </WordPillSet>
      ) : (
        <AiLoading />
      )}
    </div>
  ) : (
    <SignInRequiredMessage feature="Synonyms" />
  );
};
