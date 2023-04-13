"use client";

import { map } from "@raviqqe/hidash";
import { useState } from "react";
import styles from "./ExampleGeneration.module.scss";
import {
  Ai,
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
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks";
import { normalizeText } from "@/domain";
import { internalApiClient } from "@/main/client";
import { MdDoubleArrow } from "react-icons/md";

export const ExampleGeneration = (): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const [word, setWord] = useState("");
  const [currentWord, setCurrentWord] = useState("");
  const [context, setContext] = useState("");
  const [iterable, setIterable] = useState<
    AsyncIterable<string[]> | undefined
  >();
  const { value } = useAutomaticAsyncIterable(iterable);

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
              Generate
            </Button>
          </>
        }
        onSubmit={() => {
          // TODO Use a non-batched version of useAsyncIterable.
          setIterable(
            map(internalApiClient.generateExamples(word, context), (value) => [
              value,
            ])
          );
          setCurrentWord(word);
        }}
        title="Input"
      >
        <Field
          description="A word or phrase to use in examples"
          label={<Label htmlFor="word">Word</Label>}
        >
          <TextInput
            id="word"
            onChange={(word) => setWord(normalizeText(word))}
            placeholder="apple"
            value={word}
          />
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
      <div className={styles.icon}>
        <MdDoubleArrow />
      </div>
      <div className={styles.section}>
        <h2 className={styles.title}>Output</h2>
        <div className={styles.output}>
          {!iterable ? (
            <Ai>Hello!</Ai>
          ) : value ? (
            <AiExampleList list={value.join("")} words={[currentWord]} />
          ) : (
            <AiLoading />
          )}
        </div>
      </div>
    </div>
  ) : (
    <SignInRequiredMessage feature="Examples" />
  );
};
