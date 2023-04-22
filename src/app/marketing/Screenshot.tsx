"use client";

import { useSearchParams } from "next/navigation";
import styles from "./Screenshot.module.scss";

interface Props {
  path: string;
}

export const Screenshot = ({ path }: Props): JSX.Element => {
  const parameters = useSearchParams();
  const scale = Number(parameters?.get("scale")) || 1;
  const dimension = `${100 / scale}%`;

  return (
    <div className={styles.container}>
      <iframe
        className={styles.frame}
        src={path}
        style={{
          height: dimension,
          transform: `scale(${scale})`,
          width: dimension,
        }}
        title="Screenshot"
      />
    </div>
  );
};
