"use client";

import { useId, useState } from "react";
import { TextInput } from "../TextInput.jsx";
import { WordSuggestionList } from "./WordSuggestionList.jsx";

interface Props {
  id: string;
  word?: string;
  onChange?: (word: string) => void;
}

export const WordInput = ({ id, word, onChange }: Props): JSX.Element => {
  const listId = useId();
  const [input, setInput] = useState("");

  return (
    <>
      <TextInput
        id={id}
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
