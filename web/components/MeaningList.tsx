import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export const MeaningList = ({ children }: IProps) => <ol>{children}</ol>;
