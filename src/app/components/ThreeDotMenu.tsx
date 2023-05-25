import { type ReactNode } from "react";
import { BsThreeDots } from "react-icons/bs/index.esm.js";
import styles from "./ThreeDotMenu.module.scss";

const label = "Open a menu";

interface Props {
  children: ReactNode;
  open: boolean;
  onOpen: () => void;
}

export const ThreeDotMenu = ({
  children,
  open,
  onOpen,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <button aria-label={label} className={styles.button} title={label}>
      <BsThreeDots className={styles.icon} onClick={onOpen} />
    </button>
    {open && <div className={styles.menu}>{children}</div>}
  </div>
);
