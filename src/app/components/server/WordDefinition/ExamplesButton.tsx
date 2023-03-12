import classNames from "classnames/bind";
import { VscTriangleUp } from "react-icons/vsc";
import styles from "./ExamplesButton.module.scss";

const label = "Toggle examples";
const classes = classNames.bind(styles);

interface IProps {
  on: boolean;
  onClick: () => void;
}

export const ExamplesButton = ({ on, onClick }: IProps): JSX.Element => (
  <button
    aria-label={label}
    className={styles.container}
    onClick={onClick}
    title={label}
  >
    <VscTriangleUp className={classes("icon", { on })} />
  </button>
);
