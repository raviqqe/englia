import { type JSX, type ReactNode } from "react";
import { IoMdInformationCircleOutline } from "react-icons/io";
import styles from "./InformationButton.module.css";

interface Props {
  children: ReactNode;
}

export const InformationButton = ({ children }: Props): JSX.Element => (
  <div className={styles.container} data-tooltip={children}>
    <IoMdInformationCircleOutline className={styles.icon} />
  </div>
);
