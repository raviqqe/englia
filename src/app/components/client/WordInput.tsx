"use client";

import { useId, useState } from "react";
import { TextInput } from "../TextInput.jsx";
import { WordSuggestionList } from "./WordSuggestionList.jsx";

interface Props {
  id: string;
  word?: string;
  onChange?: (word: string) => void;
}

export const WordInput = ({ word, onChange, ...props }: Props): JSX.Element => {
  const listId = useId();
  const [input, setInput] = useState("");

  return (
    <>
      <TextInput
        {...props}
        list={listId}
        onChange={(input) => {
          onChange?.(input);
          setInput(input);
        }}
        placeholder="apple"
        value={word}
      />
      <WordSuggestionList listId={listId} word={input} />
    </>
  );
};
