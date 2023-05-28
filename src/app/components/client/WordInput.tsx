"use client";

import { useId, useState } from "react";
import { TextInput } from "../TextInput.jsx";
import { WordSuggestionList } from "./WordSuggestionList.jsx";
import configuration from "@/configuration.json";

interface Props {
  id: string;
  defaultValue?: string;
  value?: string;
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
        placeholder="apple"
        required={true}
      />
      <WordSuggestionList listId={listId} word={input} />
    </>
  );
};
