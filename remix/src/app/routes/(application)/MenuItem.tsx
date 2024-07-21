import { type ReactNode } from "react";
import { MenuItemContainer } from "./MenuItem/MenuItemContainer.jsx";
import styles from "./MenuItem.module.scss";

interface Props {
  icon: ReactNode;
  name: string;
  longName?: string;
  href: string;
  disabled?: boolean;
  className?: string;
}

export const MenuItem = ({
  icon,
  name,
  disabled,
  ...props
}: Props): JSX.Element => (
  <MenuItemContainer {...props} disabled={disabled} name={name}>
    <div className={styles.content}>
      {icon}
      <span className={styles.name}>{name}</span>
    </div>
  </MenuItemContainer>
);
