import { type ReactNode } from "react";
import { BsThreeDots } from "react-icons/bs/index.js";
import styles from "./ThreeDotMenu.module.scss";

interface IProps {
  children: ReactNode;
  open: boolean;
  onOpen: () => void;
}

export const ThreeDotMenu = ({
  children,
  open,
  onOpen,
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <button className={styles.button}>
      <BsThreeDots className={styles.icon} onClick={onOpen} />
    </button>
    {open && <div className={styles.menu}>{children}</div>}
  </div>
);
