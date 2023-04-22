"use client";

import { useSearchParams } from "next/navigation";
import styles from "./Screenshot.module.scss";
import { useMeasure } from "react-use";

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
        src={path}
        width={width * scale}
        height={height * scale}
        style={{ transform: `scale(${1 / scale})` }}
        title="Screenshot"
      />
    </div>
  );
};
