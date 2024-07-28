"use client";

import * as configuration from "@dictionary/application/configuration";
import { type SelectHTMLAttributes, useId, useState } from "react";
import { TextInput } from "../TextInput.jsx";
import { WordSuggestionList } from "./WordSuggestionList.jsx";

interface Props
  extends Pick<
    SelectHTMLAttributes<HTMLSelectElement>,
    "defaultValue" | "id" | "required" | "value"
  > {
  id: string;
  onChange?: (word: string) => void;
}

export const WordInput = ({ id, onChange, ...props }: Props): JSX.Element => {
  const listId = useId();
  const [input, setInput] = useState("");

  return (
    <>
      <TextInput
        {...props}
        id={id}
        list={listId}
        maxLength={configuration.limit.wordLength}
        minLength={1}
        onChange={(input) => {
          onChange?.(input);
          setInput(input);
        }}
        placeholder="Type in a word or phrase..."
        required
      />
      <WordSuggestionList listId={listId} word={input} />
    </>
  );
};
