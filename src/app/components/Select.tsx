import { ReactNode } from "react";

interface Props {
  id: string;
  children: ReactNode;
}

export const Select = ({ id, children }: Props): JSX.Element => (
  <select id={id} name={id}>
    {children}
  </select>
);
