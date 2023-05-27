"use client";

import { normalizeText } from "@/domain.js";
import { type ReactNode, createContext, use, useState } from "react";

interface ExampleForm {
  partOfSpeech: string;
  word: string;
  setPartOfSpeech: (partOfSpeech: string) => void;
  setWord: (word: string) => void;
}

const FormContext = createContext<ExampleForm>({
  partOfSpeech: "",
  setPartOfSpeech: () => {
    // Do nothing.
  },
  setWord: () => {
    // Do nothing.
  },
  word: "",
});

export const useExampleForm = (): ExampleForm => use(FormContext);

interface Props {
  children: ReactNode;
}

export const ExampleFormProvider = ({ children }: Props): JSX.Element => {
  const [partOfSpeech, setPartOfSpeech] = useState("");
  const [word, setWord] = useState("");

  return (
    <FormContext.Provider
      value={{
        partOfSpeech,
        setPartOfSpeech: (part) => setPartOfSpeech(normalizeText(part)),
        setWord: (word) => setWord(normalizeText(word)),
        word,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
