"use client";

import { useParams, useSearchParams } from "next/navigation.js";
import { type ReactNode, createContext, useContext, useState } from "react";
import { decodeParameters } from "@/app/utility.js";

interface ExampleForm {
  description: string;
  partOfSpeech: string;
  word: string;
  setDescription: (description: string) => void;
  setPartOfSpeech: (partOfSpeech: string) => void;
  setWord: (word: string) => void;
}

const FormContext = createContext<ExampleForm>({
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

export const useExampleForm = (): ExampleForm => useContext(FormContext);

interface Props {
  children: ReactNode;
}

export const ExampleFormProvider = ({ children }: Props): JSX.Element => {
  const parameters = decodeParameters(useParams());
  const searchParameters = useSearchParams();
  const [description, setDescription] = useState(
    searchParameters.get("description") ?? "",
  );
  const [partOfSpeech, setPartOfSpeech] = useState(
    searchParameters.get("partOfSpeech") ?? "",
  );
  const [word, setWord] = useState(parameters.word ?? "");

  return (
    <FormContext.Provider
      value={{
        description,
        partOfSpeech,
        setDescription,
        setPartOfSpeech,
        setWord,
        word,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
