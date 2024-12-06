import {
  createContext,
  type JSX,
  type ReactNode,
  useContext,
  useState,
} from "react";

interface ExampleState {
  on: boolean;
  setOn: (on: boolean) => void;
}

const ExampleContext = createContext<ExampleState>({
  on: false,
  setOn: () => {
    // Do nothing.
  },
});

export const useExample = (): ExampleState => useContext(ExampleContext);

interface Props {
  children: ReactNode;
}

export const ExampleProvider = ({ children }: Props): JSX.Element => {
  const [on, setOn] = useState(false);

  return (
    <ExampleContext.Provider value={{ on, setOn }}>
      {children}
    </ExampleContext.Provider>
  );
};
