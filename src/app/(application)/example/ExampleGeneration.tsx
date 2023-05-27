"use client";

import { useParams, useRouter } from "next/navigation.js";
import { Suspense, cache, use, useEffect, useMemo, useState } from "react";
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
  WordNotFoundMessage,
} from "@/app/components.js";
import { useAutomaticAsyncIterable, useFake } from "@/app/hooks.js";
import configuration from "@/configuration.json";
import { normalizeText } from "@/domain.js";
import { clientApiClient } from "@/main/client.js";

const checkExistence = cache((word: string) =>
  clientApiClient.checkWordDefinitionExistence(word)
);

const listVariants = cache(
  (word: string): Promise<string[]> => clientApiClient.listWordVariants(word)
);

const ExampleList = ({
  list,
  word,
}: {
  list: string;
  word: string;
}): JSX.Element => (
  <AiExampleList list={list} words={[word, ...use(listVariants(word))]} />
);

export const ExampleGeneration = (): JSX.Element => {
  const { word } = useParams();
  const existent = word && use(checkExistence(word));
  const router = useRouter();
  const fake = useFake();
  const { signedIn, loading } = {
    loading: { signedIn: false },
    signedIn: true,
  };
  const [input, setInput] = useState("");
  const iterable = useMemo(
    () => (word ? clientApiClient.generateExamples(word, {}) : undefined),
    [word]
  );
  const { value } = useAutomaticAsyncIterable(iterable);
  const text = fake
    ? configuration.fake.example.examples.join("\n")
    : value?.join("") ?? "";

  useEffect(() => {
    if (fake) {
      setInput(configuration.fake.example.word);
    }
  }, [fake]);

  return loading.signedIn ? (
    <Loading />
  ) : !signedIn && !fake ? (
    <SignInRequiredMessage feature="Examples" />
  ) : (
    <div className={styles.container}>
      <Form
        buttons={
          <>
            <Button
              onClick={() => {
                setInput("");
              }}
              theme="secondary"
            >
              Reset
            </Button>
            <Button disabled={!input.trim()} type="submit">
              View
            </Button>
          </>
        }
        className={styles.form}
        onSubmit={() => router.push(`/example/${normalizeText(input)}`)}
      >
        <Field
          description="A word or phrase to use in examples"
          label={<Label htmlFor="word">Word</Label>}
        >
          <WordInput id="word" onChange={setInput} word={input} />
        </Field>
        <Field
          description="Part of speech of the word as which it is used in examples. (optional)"
          label={<Label htmlFor="part-of-speech">Part Of Speech</Label>}
        >
          <TextInput
            id="part-of-speech"
            onChange={setPartOfSpeech}
            placeholder="noun, verb..."
            value={partOfSpeech}
          />
        </Field>
        <Field
          description="Definition of the word in examples. (optional)"
          label={<Label htmlFor="definition">Definition</Label>}
        >
          <TextInput
            id="definition"
            onChange={setDefinition}
            value={definition}
          />
        </Field>
      </Form>
      {existent ? (
        (iterable || fake) && (
          <div className={styles.section}>
            <h2 className={styles.title}>Examples</h2>
            <div className={styles.output}>
              {text ? (
                <Suspense fallback={<AiLoading />}>
                  <ExampleList list={text} word={word} />
                </Suspense>
              ) : (
                <AiLoading />
              )}
            </div>
          </div>
        )
      ) : word ? (
        <WordNotFoundMessage word={word} />
      ) : null}
    </div>
  );
};
