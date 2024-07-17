import { type ReactNode } from "react";
import { type Props as PageProps } from "./page.js";

interface Props extends PageProps {
  children: ReactNode;
  modal: ReactNode;
}

export default ({ children, modal }: Props): JSX.Element => (
  <>
    {children}
    {modal}
  </>
);
