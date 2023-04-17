"use client";

import { createContext, type ReactNode, useContext } from "react";
import { useToggle as useState } from "react-use";

interface ExamplesState {
  on: boolean;
  setOn: (on: boolean) => void;
}

const ExamplesContext = createContext<ExamplesState>({
  on: false,
  setOn: () => {
    // Do nothing.
  },
});

export const useExamples = (): ExamplesState => useContext(ExamplesContext);

interface Props {
  children: ReactNode;
}

export const ExamplesProvider = ({ children }: Props): JSX.Element => {
  const [on, setOn] = useState(false);

  return (
    <ExamplesContext.Provider value={{ on, setOn }}>
      {children}
    </ExamplesContext.Provider>
  );
};
