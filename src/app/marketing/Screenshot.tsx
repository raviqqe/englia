"use client";

import { useSearchParams } from "next/navigation";
import { useMeasure } from "react-use";
import styles from "./Screenshot.module.scss";

interface Props {
  path: string;
}

export const Screenshot = ({ path }: Props): JSX.Element => {
  const parameters = useSearchParams();
  const [ref, { width, height }] = useMeasure<HTMLDivElement>();
  const scale = (Number(parameters?.get("width")) || width) / width;

  return (
    <div className={styles.container} ref={ref}>
      <iframe
        className={styles.frame}
        height={height * scale}
        src={path}
        style={{ transform: `scale(${1 / scale})` }}
        title="Screenshot"
        width={width * scale}
      />
    </div>
  );
};
