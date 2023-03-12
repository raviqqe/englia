"use client";

import classNames from "classnames/bind";
import { VscTriangleUp } from "react-icons/vsc";
import styles from "./ExamplesButton.module.scss";
import { useExamples } from "./hooks/examples";

const label = "Toggle examples";
const classes = classNames.bind(styles);

interface IProps {
  examples: string[];
}

export const ExamplesButton = ({ examples }: IProps): JSX.Element | null => {
  const { on, toggle } = useExamples();

  return examples.length ? (
    <button
      aria-label={label}
      className={styles.button}
      onClick={toggle}
      title={label}
    >
      <VscTriangleUp className={classes("icon", { on })} />
    </button>
  ) : null;
};
