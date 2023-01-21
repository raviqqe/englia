import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const MeaningDefinition = ({ children }: IProps) => (
  <li>
    <summary>{children}</summary>
  </li>
);
