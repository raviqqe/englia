import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const Word = ({ children }: IProps) => <div>{children}</div>;
