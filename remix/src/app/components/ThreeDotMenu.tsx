import { type JSX, type ReactNode } from "react";
import { BsThreeDots } from "react-icons/bs";
import styles from "./ThreeDotMenu.module.css";

const label = "Open a menu";

interface Props {
  children: ReactNode;
  onOpen: () => void;
  open: boolean;
}

export const ThreeDotMenu = ({
  children,
  onOpen,
  open,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <button aria-label={label} className={styles.button} title={label}>
      <BsThreeDots className={styles.icon} onClick={onOpen} />
    </button>
    {open && <div className={styles.menu}>{children}</div>}
  </div>
);
