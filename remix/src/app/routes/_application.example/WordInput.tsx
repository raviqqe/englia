import type { JSX } from "react";
import { useExampleForm } from "./hooks/example.js";
import { WordInput as Component } from "~/app/components/client/WordInput.js";

interface Props {
  id: string;
}

export const WordInput = (props: Props): JSX.Element => {
  const { setWord, word } = useExampleForm();

  return <Component {...props} onChange={setWord} value={word} />;
};
