import { type ReactNode } from "react";
import { MenuItemContainer } from "./MenuItem/MenuItemContainer.js";
import styles from "./MenuItem.module.scss.js";

interface Props {
  icon: ReactNode;
  name: string;
  longName?: string;
  badge?: ReactNode;
  href: string;
}

export const MenuItem = ({
  icon,
  name,
  badge,
  ...props
}: Props): JSX.Element => (
  <MenuItemContainer {...props} name={name}>
    <div className={styles.content}>
      {icon}
      <span className={styles.name}>{name}</span>
    </div>
    {badge && <div className={styles.badge}>{badge}</div>}
  </MenuItemContainer>
);
