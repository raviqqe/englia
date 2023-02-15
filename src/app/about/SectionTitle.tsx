import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./SectionTitle.module.scss";

interface IProps {
  className?: string;
  children: ReactNode;
}

export const SectionTitle = ({ className, children }: IProps): JSX.Element => (
  <h2 className={classNames(styles.title, className)}>{children}</h2>
);
