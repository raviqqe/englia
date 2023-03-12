import { type ReactNode } from "react";
import { BsThreeDots } from "react-icons/bs";
import styles from "./ThreeDotMenu.module.scss";

const label = "Open a menu";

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
    <button aria-label={label} className={styles.button} title={label}>
      <BsThreeDots className={styles.icon} onClick={onOpen} />
    </button>
    {open && <div className={styles.menu}>{children}</div>}
  </div>
);
