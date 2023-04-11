"use client";

import { useMemo, useState } from "react";
import styles from "./ExampleGeneration.module.scss";
import { Button, TextInput } from "@/app/components";
import { Field } from "@/app/components/Field";
import { Label } from "@/app/components/Label";
import { normalizeText } from "@/domain";

export const ExampleGeneration = (): JSX.Element => {
  const [word, setWord] = useState("");
  const [contextWordsString, setContextWordsString] = useState("");
  const [visible, setVisible] = useState(false);

  const contextWords = useMemo(
    () => contextWordsString.split(" ").map(normalizeText).filter(Boolean),
    [contextWordsString]
  );

  return (
    <div className={styles.container}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          setVisible(true);
        }}
      >
        <Field>
          <Label id="word">Word (or idiom)</Label>
          <TextInput
            id="word"
            value={word ?? ""}
            onChange={(word) => setWord(normalizeText(word))}
          />
        </Field>
        <Field>
          <Label id="context">Context words</Label>
          <TextInput
            id="context"
            value={contextWordsString}
            onChange={setContextWordsString}
          />
        </Field>
        <div className={styles.buttons}>
          <Button
            onClick={() => {
              setWord("");
              setContextWordsString("");
            }}
            theme="secondary"
          >
            Reset
          </Button>
          <Button disabled={!word} onClick={() => setVisible(true)}>
            Generate
          </Button>
        </div>
      </form>
      <div>
        {visible && (
          <>
            {word} {contextWords.join(" ")}
          </>
        )}
      </div>
    </div>
  );
};
