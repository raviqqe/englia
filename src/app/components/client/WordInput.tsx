"use client";

import { useId } from "react";
import { TextInput } from "../TextInput.jsx";
import { WordSuggestionList } from "./WordSuggestionList.jsx";

interface Props {
  id: string;
  word: string;
  onChange: (word: string) => void;
}

export const WordInput = ({ word, onChange, ...props }: Props): JSX.Element => {
  const listId = useId();

  return (
    <>
      <TextInput
        {...props}
        list={listId}
        onChange={onChange}
        placeholder="apple"
        value={word}
      />
      <WordSuggestionList listId={listId} word={word} />
    </>
  );
};
