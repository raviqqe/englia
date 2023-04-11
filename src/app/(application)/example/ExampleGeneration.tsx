"use client";

import { useState } from "react";
import styles from "./ExampleGeneration.module.scss";
import { Button, TextInput } from "@/app/components";
import { Field } from "@/app/components/Field";
import { Label } from "@/app/components/Label";
import { normalizeText } from "@/domain";

export const ExampleGeneration = (): JSX.Element => {
  const [word, setWord] = useState<string | null>(null);
  const [contextWords, setContextWords] = useState<string[]>([]);
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <Field>
          <Label id="word">Word (or idiom)</Label>
          <TextInput
            id="word"
            onChange={(word) => setWord(normalizeText(word))}
          />
        </Field>
        <Field>
          <Label id="context">Context words</Label>
          <TextInput
            id="context"
            onChange={(text) =>
              setContextWords(
                text.split(" ").map(normalizeText).filter(Boolean)
              )
            }
          />
        </Field>
        <div className={styles.buttons}>
          <Button
            onClick={() => {
              setWord(null);
              setContextWords([]);
            }}
            theme="secondary"
          >
            Reset
          </Button>
          <Button onClick={() => setVisible(true)}>Generate</Button>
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
