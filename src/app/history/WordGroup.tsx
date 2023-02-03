import { ReactNode } from "react";

interface IProps {
  title: string;
  children: ReactNode;
}

export const WordGroup = ({ title, children }: IProps): JSX.Element => (
  <section>
    <h2>{title}</h2>
    {children}
  </section>
);
