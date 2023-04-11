"use client";

import { TextInput } from "@/app/components";
import { normalizeText } from "@/domain";
import { useState } from "react";
import styles from "./ExampleGeneration.module.scss";
import { Field } from "@/app/components/Field";
import { Label } from "@/app/components/Label";

export const ExampleGeneration = (): JSX.Element => {
  const [word, setWord] = useState<string | null>(null);
  const [contextWords, setContextWords] = useState<string[]>([]);

  return (
    <div className={styles.container}>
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
            setContextWords(text.split(" ").map(normalizeText).filter(Boolean))
          }
        />
      </Field>
      <div>
        {word} {contextWords.join(" ")}
      </div>
    </div>
  );
};
