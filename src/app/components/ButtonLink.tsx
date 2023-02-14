import { ReactNode } from "react";
import styles from "./ButtonLink.module.scss";

interface IProps {
  children?: ReactNode;
  onClick: () => void;
}

export const ButtonLink = (props: IProps): JSX.Element => (
  <button className={styles.link} {...props} />
);
