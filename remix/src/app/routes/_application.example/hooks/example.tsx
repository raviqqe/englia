import {
  createContext,
  type JSX,
  type ReactNode,
  useContext,
  useState,
} from "react";
import { useParams, useSearchParams } from "react-router";

interface ExampleForm {
  description: string;
  partOfSpeech: string;
  setDescription: (description: string) => void;
  setPartOfSpeech: (partOfSpeech: string) => void;
  setWord: (word: string) => void;
  word: string;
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
  const parameters = useParams();
  const [searchParameters] = useSearchParams();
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
