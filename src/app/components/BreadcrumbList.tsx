import styles from "./BreadcrumbList.module.scss";

const separator = " ▸ ";

interface IProps {
  segments: string[];
}

export const BreadcrumbList = ({ segments }: IProps): JSX.Element => (
  <span className={styles.container}>{segments.join(separator)}</span>
);
