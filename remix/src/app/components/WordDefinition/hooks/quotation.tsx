import { createContext, type JSX, type ReactNode, use, useState } from "react";

interface QuotationState {
  on: boolean;
  setOn: (on: boolean) => void;
}

const Context = createContext<QuotationState>({
  on: false,
  setOn: () => {
    // Do nothing.
  },
});

export const useQuotation = (): QuotationState => use(Context);

interface Props {
  children: ReactNode;
}

export const QuotationProvider = ({ children }: Props): JSX.Element => {
  const [on, setOn] = useState(false);

  return <Context value={{ on, setOn }}>{children}</Context>;
};
