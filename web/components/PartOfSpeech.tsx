import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const PartOfSpeech = ({ children }: IProps) => <h2>{children}</h2>;
