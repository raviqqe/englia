"use client";

import { map } from "@raviqqe/hidash";
import { useState } from "react";
import { useAsync } from "react-use";
import styles from "./ExampleGeneration.module.scss";
import {
  AiIcon,
  Button,
  Field,
  Label,
  LinkedText,
  Loading,
  SignInRequiredMessage,
  TextInput,
} from "@/app/components";
import { useAsyncIterable, useSettings } from "@/app/hooks";
import { normalizeText, parseList } from "@/domain";
import { internalApiClient } from "@/main/client";

export const ExampleGeneration = (): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const [word, setWord] = useState("");
  const [context, setContext] = useState("");
  const [iterable, setIterable] = useState<
    AsyncIterable<string[]> | undefined
  >();
  // TODO Use a non-batched version of useAsyncIterable.
  const { value, next } = useAsyncIterable(iterable);

  useAsync(async () => {
    await next();
  }, [next]);

  return loading.signedIn ? (
    <Loading />
  ) : signedIn ? (
    <div className={styles.container}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          setIterable(
            map(internalApiClient.generateExamples(word, context), (value) => [
              value,
            ])
          );
        }}
      >
        <Field>
          <Label htmlFor="word">Word (or idiom)</Label>
          <TextInput
            id="word"
            onChange={(word) => setWord(normalizeText(word))}
            value={word}
          />
        </Field>
        <Field>
          <Label htmlFor="context">Context words</Label>
          <TextInput id="context" onChange={setContext} value={context} />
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
        <div className={styles.ai}>
          <div className={styles.icon}>
            <AiIcon />
          </div>
          <ul className={styles.examples}>
            {parseList(value?.join("") ?? "").map((example) => (
              <li key={example}>
                <LinkedText words={[word]}>{example}</LinkedText>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  ) : (
    <SignInRequiredMessage feature="Examples" />
  );
};
