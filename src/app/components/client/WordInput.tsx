"use client";

import { useWordSuggestion } from "@/app/hooks";
import { TextInput } from "../TextInput";
import { useId } from "react";

interface Props {
  id: string;
  word: string;
  onChange: (word: string) => void;
}

export const WordInput = ({ word, onChange, ...props }: Props): JSX.Element => {
  const listId = useId();
  const words = useWordSuggestion(word);

  return (
    <>
      <TextInput
        {...props}
        list={listId}
        onChange={onChange}
        placeholder="apple"
        value={word}
      />
      <datalist id={listId}>
        {words.map((word) => (
          <option key={word} value={word} />
        ))}
      </datalist>
    </>
  );
};
