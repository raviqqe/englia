import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const Meaning = ({ children }: IProps) => <summary>{children}</summary>;
