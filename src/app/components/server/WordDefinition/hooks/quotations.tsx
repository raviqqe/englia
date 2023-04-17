"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

interface QuotationsState {
  on: boolean;
  setOn: (on: boolean) => void;
}

const QuotationsContext = createContext<QuotationsState>({
  on: false,
  setOn: () => {
    // Do nothing.
  },
});

export const useQuotations = (): QuotationsState =>
  useContext(QuotationsContext);

interface Props {
  children: ReactNode;
}

export const QuotationProvider = ({ children }: Props): JSX.Element => {
  const [on, setOn] = useState(false);

  return (
    <QuotationsContext.Provider value={{ on, setOn }}>
      {children}
    </QuotationsContext.Provider>
  );
};
