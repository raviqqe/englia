import { type ReactNode } from "react";
import styles from "./MenuItem.module.scss";
import { MenuItemContainer } from "./MenuItem/MenuItemContainer";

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
  longName,
  badge,
  ...props
}: Props): JSX.Element => {
  return (
    <MenuItemContainer {...props} name={name} longName={longName}>
      <div className={styles.content}>
        {icon}
        <span className={styles.name}>{name}</span>
      </div>
      {badge && <div className={styles.badge}>{badge}</div>}
    </MenuItemContainer>
  );
};
