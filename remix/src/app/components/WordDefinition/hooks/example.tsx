import { createContext, type JSX, type ReactNode, use, useState } from "react";

interface ExampleState {
  on: boolean;
  setOn: (on: boolean) => void;
}

const Context = createContext<ExampleState>({
  on: false,
  setOn: () => {
    // Do nothing.
  },
});

export const useExample = (): ExampleState => use(Context);

interface Props {
  children: ReactNode;
}

export const ExampleProvider = ({ children }: Props): JSX.Element => {
  const [on, setOn] = useState(false);

  return <Context value={{ on, setOn }}>{children}</Context>;
};
