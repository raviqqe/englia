"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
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
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks";
import { normalizeText } from "@/domain";
import { internalApiClient } from "@/main/client";

export const ExampleGeneration = (): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const [rawWord, setWord] = useState("");
  const word = useMemo(() => normalizeText(rawWord), [rawWord]);
  const [context, setContext] = useState("");
  const { value: variants } = useAsync(
    async () => (signedIn ? internalApiClient.getWordVariants(word) : []),
    [signedIn, word]
  );
  const [iterable, setIterable] = useState<AsyncIterable<string> | undefined>();
  const { value } = useAutomaticAsyncIterable(iterable);
  const submit = useCallback(
    (word: string, context: string) =>
      setIterable(internalApiClient.generateExamples(word, { context })),
    [setIterable]
  );

  const parameters = useSearchParams();

  // Primarily for store listing screenshots
  useEffect(() => {
    const context = parameters?.get("context");

    if (context) {
      setContext(context);
    }

    const word = parameters?.get("word");

    if (word) {
      setWord(word);
      submit(word, context ?? "");
    }
  }, [parameters, submit]);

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
        onSubmit={() => submit(word, context)}
      >
        <Field
          description="A word or phrase to use in examples"
          label={<Label htmlFor="word">Word</Label>}
        >
          <WordInput id="word" onChange={setWord} word={rawWord} />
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
                words={[word, ...(variants ?? [])]}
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
