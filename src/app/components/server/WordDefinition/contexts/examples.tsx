"use client";

import { createContext, ReactNode } from "react";
import { useToggle } from "react-use";

export const ExamplesContext = createContext<{
  on: boolean;
  toggle: () => void;
}>({
  on: false,
  toggle: () => {
    // Do nothing.
  },
});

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
