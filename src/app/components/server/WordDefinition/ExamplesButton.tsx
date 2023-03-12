"use client";

import classNames from "classnames/bind";
import { VscTriangleUp } from "react-icons/vsc";
import { useToggle } from "react-use";
import { LinkedText } from "../../LinkedText";
import styles from "./ExamplesButton.module.scss";

const label = "Toggle examples";
const classes = classNames.bind(styles);

interface IProps {
  examples: string[];
}

export const ExamplesButton = ({ examples }: IProps): JSX.Element | null => {
  const [on, toggle] = useToggle(false);

  return examples.length ? (
    <>
      <button
        aria-label={label}
        className={styles.button}
        onClick={toggle}
        title={label}
      >
        <VscTriangleUp className={classes("icon", { on })} />
      </button>
      {on && (
        <ul className={styles.examples}>
          {examples.map((example) => (
            <li key={example}>
              <LinkedText>{example}</LinkedText>
            </li>
          ))}
        </ul>
      )}
    </>
  ) : null;
};
