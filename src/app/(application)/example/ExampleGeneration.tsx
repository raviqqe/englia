"use client";

import { map } from "@raviqqe/hidash";
import { useState } from "react";
import styles from "./ExampleGeneration.module.scss";
import {
  AiExampleList,
  Button,
  Field,
  Label,
  Loading,
  SignInRequiredMessage,
  TextInput,
} from "@/app/components";
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks";
import { normalizeText } from "@/domain";
import { internalApiClient } from "@/main/client";

export const ExampleGeneration = (): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const [word, setWord] = useState("");
  const [context, setContext] = useState("");
  const [iterable, setIterable] = useState<
    AsyncIterable<string[]> | undefined
  >();
  const { value } = useAutomaticAsyncIterable(iterable);

  return loading.signedIn ? (
    <Loading />
  ) : signedIn ? (
    <div className={styles.container}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          // TODO Use a non-batched version of useAsyncIterable.
          setIterable(
            map(internalApiClient.generateExamples(word, context), (value) => [
              value,
            ])
          );
        }}
      >
        <Field label={<Label htmlFor="word">Word (or idiom)</Label>}>
          <TextInput
            id="word"
            onChange={(word) => setWord(normalizeText(word))}
            placeholder="apple"
            value={word}
          />
        </Field>
        <Field label={<Label htmlFor="context">Context</Label>}>
          <TextInput
            id="context"
            onChange={setContext}
            placeholder="business, academic, cooking..."
            value={context}
          />
        </Field>
        <div className={styles.buttons}>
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
            Generate
          </Button>
        </div>
      </form>
      {iterable && (
        <AiExampleList words={[word]} list={value?.join("") ?? ""} />
      )}
    </div>
  ) : (
    <SignInRequiredMessage feature="Examples" />
  );
};
