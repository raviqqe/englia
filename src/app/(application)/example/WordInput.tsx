"use client";

import { useExampleForm } from "./hooks/example.jsx";
import { WordInput as Component } from "@/app/components/client.js";

interface Props {
  id: string;
}

export const WordInput = (props: Props): JSX.Element => {
  const { current, setWord } = useExampleForm();

  return (
    <Component {...props} defaultValue={current.word} onChange={setWord} />
  );
};
