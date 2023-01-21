import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const MeaningItem = ({ children }: IProps) => (
  <li>
    <details>{children}</details>
  </li>
);
