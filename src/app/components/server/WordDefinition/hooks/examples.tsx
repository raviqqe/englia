"use client";

import { createContext, type ReactNode, useContext } from "react";
import { useToggle } from "react-use";

interface IExamplesState {
  on: boolean;
  toggle: () => void;
}

const ExamplesContext = createContext<IExamplesState>({
  on: false,
  toggle: () => {
    // Do nothing.
  },
});

export const useExamples = (): IExamplesState => useContext(ExamplesContext);

interface IProps {
  children: ReactNode;
}

export const ExamplesProvider = ({ children }: IProps): JSX.Element => {
  const [on, toggle] = useToggle(false);

  return (
    <ExamplesContext.Provider value={{ on, toggle }}>
      {children}
    </ExamplesContext.Provider>
  );
};
