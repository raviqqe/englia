import { type JSX } from "react";
import { useMeasure } from "react-use";
import styles from "./Screenshot.module.css";

interface Props {
  path: string;
  width?: number;
}

export const Screenshot = ({
  path,
  width: defaultWidth,
}: Props): JSX.Element => {
  const [ref, { height, width }] = useMeasure<HTMLDivElement>();
  const scale = (defaultWidth ?? width) / width;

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
