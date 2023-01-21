import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps) => <h2>{children}</h2>;
