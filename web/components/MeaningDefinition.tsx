import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const Meaning = ({ children }: IProps) => (
  <li>
    <summary>{children}</summary>
  </li>
);
