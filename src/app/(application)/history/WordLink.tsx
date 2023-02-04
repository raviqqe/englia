import Link from "next/link";
import { HiOutlineExternalLink } from "react-icons/hi";
import styles from "./WordLink.module.scss";

interface IProps {
  word: string;
}

export const WordLink = ({ word }: IProps): JSX.Element => (
  <Link className={styles.container} href={`/search/${word}`}>
    {word}
    <HiOutlineExternalLink />
  </Link>
);
