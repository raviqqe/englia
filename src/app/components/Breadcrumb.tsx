import Link from "next/link";
import styles from "./Breadcrumb.module.scss";

interface IProps {
  href: string;
  children: string;
}

export const Breadcrumb = ({ href, children }: IProps): JSX.Element => (
  <Link href={href}>{children}</Link>
);
