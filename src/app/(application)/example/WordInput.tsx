"use client";

import { useExampleForm } from "./hooks/example.jsx";
import { WordInput as Component } from "@/app/components/client/WordInput.jsx";

interface Props {
  id: string;
}

export const WordInput = (props: Props): JSX.Element => {
  const { word, setWord } = useExampleForm();

  return <Component {...props} onChange={setWord} value={word} />;
};
