"use client";

import { createContext, type ReactNode, useContext } from "react";
import { useToggle } from "react-use";

interface ExamplesState {
  on: boolean;
  toggle: () => void;
}

const ExamplesContext = createContext<ExamplesState>({
  on: false,
  toggle: () => {
    // Do nothing.
  },
});

export const useExamples = (): ExamplesState => useContext(ExamplesContext);

interface Props {
  children: ReactNode;
}

export const ExamplesProvider = ({ children }: Props): JSX.Element => {
  const [on, toggle] = useToggle(false);

  return (
    <ExamplesContext.Provider value={{ on, toggle }}>
      {children}
    </ExamplesContext.Provider>
  );
};
