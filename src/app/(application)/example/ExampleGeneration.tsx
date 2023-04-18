"use client";

import { map } from "@raviqqe/hidash";
import { useState } from "react";
import { useAsync } from "react-use";
import styles from "./ExampleGeneration.module.scss";
import {
  AiExampleList,
  AiLoading,
  Button,
  Field,
  Form,
  Label,
  Loading,
  SignInRequiredMessage,
  TextInput,
} from "@/app/components";
import { WordInput } from "@/app/components/client";
import { useAutomaticChunkedAsyncIterable, useSettings } from "@/app/hooks";
import { normalizeText } from "@/domain";
import { internalApiClient } from "@/main/client";

export const ExampleGeneration = (): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const [word, setWord] = useState("");
  const [currentWord, setCurrentWord] = useState("");
  const [context, setContext] = useState("");
  const { value: variants } = useAsync(
    async () =>
      signedIn ? internalApiClient.getWordVariants(currentWord) : [],
    [signedIn, currentWord]
  );
  const [iterable, setIterable] = useState<
    AsyncIterable<string[]> | undefined
  >();
  const { value } = useAutomaticChunkedAsyncIterable(iterable);

  return loading.signedIn ? (
    <Loading />
  ) : signedIn ? (
    <div className={styles.container}>
      <Form
        buttons={
          <>
            <Button
              onClick={() => {
                setWord("");
                setContext("");
              }}
              theme="secondary"
            >
              Reset
            </Button>
            <Button disabled={!word} type="submit">
              View
            </Button>
          </>
        }
        className={styles.form}
        onSubmit={() => {
          // TODO Use a non-batched version of useAsyncIterable.
          setIterable(
            map(
              internalApiClient.generateExamples(word, { context }),
              (value) => [value]
            )
          );
          setCurrentWord(normalizeText(word));
        }}
      >
        <Field
          description="A word or phrase to use in examples"
          label={<Label htmlFor="word">Word</Label>}
        >
          <WordInput id="word" onChange={setWord} word={word} />
        </Field>
        <Field
          description="Words or sentences describing context where the word is used. (optional)"
          label={<Label htmlFor="context">Context</Label>}
        >
          <TextInput
            id="context"
            onChange={setContext}
            placeholder="cooking, business..."
            value={context}
          />
        </Field>
      </Form>
      {iterable && (
        <div className={styles.section}>
          <h2 className={styles.title}>Examples</h2>
          <div className={styles.output}>
            {value?.length ? (
              <AiExampleList
                list={value.join("")}
                words={[currentWord, ...(variants ?? [])]}
              />
            ) : (
              <AiLoading />
            )}
          </div>
        </div>
      )}
    </div>
  ) : (
    <SignInRequiredMessage feature="Examples" />
  );
};
