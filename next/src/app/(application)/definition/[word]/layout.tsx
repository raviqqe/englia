import { type ReactNode } from "react";
import { type Props as PageProps } from "./page.js";

interface Props extends PageProps {
  children: ReactNode;
  modal: ReactNode;
}

export default async ({ children, modal }: Props): Promise<JSX.Element> => {
  return (
    <>
      {children}
      {modal}
    </>
  );
};
