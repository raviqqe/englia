import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const Notfication = ({ children }: Props): JSX.Element => (
  <div>{children}</div>
);
