"use client";

import { useId, useState } from "react";
import { TextInput } from "../TextInput.jsx";
import { WordSuggestionList } from "./WordSuggestionList.jsx";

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
