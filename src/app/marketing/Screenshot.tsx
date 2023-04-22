"use client";

import { useSearchParams } from "next/navigation";
import styles from "./Screenshot.module.scss";

interface Props {
  path: string;
}

export const Screenshot = ({ path }: Props): JSX.Element => {
  const parameters = useSearchParams();

  return (
    <div className={styles.container}>
      <iframe
        className={styles.frame}
        src={path}
        style={{ transform: `scale(${parameters?.get("scale") ?? 1})` }}
        title="Screenshot"
      />
    </div>
  );
};
