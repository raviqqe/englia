import { ReactNode } from "react";
import styles from "./Dialog.module.scss";

interface Props {
  children: ReactNode;
}

export const Dialog = ({ children }: Props): JSX.Element => (
  <dialog open>{children}</dialog>
);
