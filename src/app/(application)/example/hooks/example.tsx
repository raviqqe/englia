"use client";

import { useParams, useSearchParams } from "next/navigation.js";
import { type ReactNode, createContext, use, useState } from "react";

interface ExampleForm {
  current: {
    description: string;
    partOfSpeech: string;
    word: string;
  };
  description: string;
  partOfSpeech: string;
  word: string;
  setDescription: (description: string) => void;
  setPartOfSpeech: (partOfSpeech: string) => void;
  setWord: (word: string) => void;
}

const FormContext = createContext<ExampleForm>({
  current: {
    description: "",
    partOfSpeech: "",
    word: "",
  },
  description: "",
  partOfSpeech: "",
  setDescription: () => {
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
    description: searchParameters.get("description") ?? "",
    partOfSpeech: searchParameters.get("partOfSpeech") ?? "",
    word: decodeURIComponent(parameters.word ?? ""),
  };
  const [description, setDefinition] = useState(current.description);
  const [partOfSpeech, setPartOfSpeech] = useState(current.partOfSpeech);
  const [word, setWord] = useState(current.word);

  return (
    <FormContext.Provider
      value={{
        current,
        description,
        partOfSpeech,
        setDescription: setDefinition,
        setPartOfSpeech,
        setWord,
        word,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
