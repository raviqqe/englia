import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const Word = ({ children }: IProps) => <h1>{children}</h1>;
