"use client";

import { Suspense, cache, use, useEffect, useMemo, useState } from "react";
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
import { useAutomaticAsyncIterable, useFake, useSettings } from "@/app/hooks";
import configuration from "@/configuration.json";
import { normalizeText } from "@/domain";
import { internalApiClient } from "@/main/client";

const listVariants = cache(
  (word: string): Promise<string[]> => internalApiClient.listWordVariants(word)
);

const ExampleList = ({
  list,
  word,
}: {
  list: string;
  word: string;
}): JSX.Element => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>
    {list ? (
      <AiExampleList list={list} words={[word, ...use(listVariants(word))]} />
    ) : (
      <AiLoading />
    )}
  </>
);

export const ExampleGeneration = (): JSX.Element => {
  const fake = useFake();
  const { signedIn, loading } = useSettings();
  const [rawWord, setWord] = useState("");
  const word = useMemo(() => normalizeText(rawWord), [rawWord]);
  const [context, setContext] = useState("");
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
            <Suspense fallback={<AiLoading />}>
              <ExampleList list={text} word={word} />
            </Suspense>
          </div>
        </div>
      )}
    </div>
  ) : (
    <SignInRequiredMessage feature="Examples" />
  );
};
