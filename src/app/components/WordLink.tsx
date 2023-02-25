import Link from "next/link";
import styles from "./WordLink.module.scss";
import { LinkIcon } from "@/app/components";

interface IProps {
  word: string;
}

export const WordLink = ({ word }: IProps): JSX.Element => (
  <Link className={styles.container} href={`/search/${word}`}>
    {word}
    <LinkIcon />
  </Link>
);
