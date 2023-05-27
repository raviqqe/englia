"use client";

import { type ReactNode, createContext, use, useState } from "react";
import { normalizeText } from "@/domain.js";
import { useParams, useSearchParams } from "next/navigation.js";

interface ExampleForm {
  current: {
    definition: string;
    partOfSpeech: string;
    word: string;
  };
  partOfSpeech: string;
  word: string;
  setPartOfSpeech: (partOfSpeech: string) => void;
  setWord: (word: string) => void;
}

const FormContext = createContext<ExampleForm>({
  current: {
    definition: "",
    partOfSpeech: "",
    word: "",
  },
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
  const parameters = useParams();
  const searchParameters = useSearchParams();
  const [partOfSpeech, setPartOfSpeech] = useState("");
  const [word, setWord] = useState("");

  return (
    <FormContext.Provider
      value={{
        current: {
          definition: searchParameters.get("definition") ?? "",
          partOfSpeech: searchParameters.get("partOfSpeech") ?? "",
          word: parameters.word ?? "",
        },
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
