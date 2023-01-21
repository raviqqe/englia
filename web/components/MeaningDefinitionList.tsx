import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const MeaningDefinitionList = ({ children }: IProps) => (
  <ol>{children}</ol>
);
