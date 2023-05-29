"use client";

import { useParams, useSearchParams } from "next/navigation.js";
import { type ReactNode, createContext, use, useState } from "react";

interface ExampleForm {
  current: {
    definition: string;
    partOfSpeech: string;
    word: string;
  };
  definition: string;
  partOfSpeech: string;
  word: string;
  setDefinition: (definition: string) => void;
  setPartOfSpeech: (partOfSpeech: string) => void;
  setWord: (word: string) => void;
}

const FormContext = createContext<ExampleForm>({
  current: {
    definition: "",
    partOfSpeech: "",
    word: "",
  },
  definition: "",
  partOfSpeech: "",
  setDefinition: () => {
    // Do nothing.
  },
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
  const current = {
    definition: searchParameters.get("definition") ?? "",
    partOfSpeech: searchParameters.get("partOfSpeech") ?? "",
    word: decodeURIComponent(parameters.word ?? ""),
  };
  const [definition, setDefinition] = useState(current.definition);
  const [partOfSpeech, setPartOfSpeech] = useState(current.partOfSpeech);
  const [word, setWord] = useState(current.word);

  return (
    <FormContext.Provider
      value={{
        current,
        definition,
        partOfSpeech,
        setDefinition,
        setPartOfSpeech,
        setWord,
        word,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
