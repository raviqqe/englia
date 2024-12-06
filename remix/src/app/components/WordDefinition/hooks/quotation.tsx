import {
  createContext,
  type JSX,
  type ReactNode,
  useContext,
  useState,
} from "react";

interface QuotationState {
  on: boolean;
  setOn: (on: boolean) => void;
}

const QuotationContext = createContext<QuotationState>({
  on: false,
  setOn: () => {
    // Do nothing.
  },
});

export const useQuotation = (): QuotationState => useContext(QuotationContext);

interface Props {
  children: ReactNode;
}

export const QuotationProvider = ({ children }: Props): JSX.Element => {
  const [on, setOn] = useState(false);

  return (
    <QuotationContext.Provider value={{ on, setOn }}>
      {children}
    </QuotationContext.Provider>
  );
};
