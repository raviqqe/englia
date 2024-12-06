import { type JSX, type ReactNode } from "react";
import { MenuItemContainer } from "./MenuItem/MenuItemContainer.js";
import styles from "./MenuItem.module.scss";

interface Props {
  className?: string;
  disabled?: boolean;
  icon: ReactNode;
  longName?: string;
  name: string;
  to: string;
}

export const MenuItem = ({
  disabled,
  icon,
  name,
  ...props
}: Props): JSX.Element => (
  <MenuItemContainer {...props} disabled={disabled} name={name}>
    <div className={styles.content}>
      {icon}
      <span className={styles.name}>{name}</span>
    </div>
  </MenuItemContainer>
);
