"use client";

import { useEffect, useMemo, useState } from "react";
import { useAsync } from "react-use";
import styles from "./ExampleGeneration.module.scss";
import { WordInput } from "@/app/components/client.js";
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
} from "@/app/components.js";
import {
  useAutomaticAsyncIterable,
  useFake,
  useSettings,
} from "@/app/hooks.js";
import configuration from "@/configuration.json";
import { normalizeText } from "@/domain.js";
import { internalApiClient } from "@/main/client.js";

export const ExampleGeneration = (): JSX.Element => {
  const fake = useFake();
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
  const text = fake
    ? configuration.fake.example.examples.join("\n")
    : value?.join("") ?? "";

  useEffect(() => {
    if (fake) {
      setWord(configuration.fake.example.word);
      setContext(configuration.fake.example.context);
    }
  }, [fake]);

  return loading.signedIn ? (
    <Loading />
  ) : signedIn || fake ? (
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
        onSubmit={() =>
          setIterable(internalApiClient.generateExamples(word, { context }))
        }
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
      {(iterable || fake) && (
        <div className={styles.section}>
          <h2 className={styles.title}>Examples</h2>
          <div className={styles.output}>
            {text ? (
              <AiExampleList list={text} words={[word, ...(variants ?? [])]} />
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
