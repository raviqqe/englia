import classNames from "classnames/bind.js";
import { VscTriangleUp } from "react-icons/vsc/index.js";
import styles from "./ExamplesButton.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  on: boolean;
  onClick: () => void;
}

export const ExamplesButton = ({ on, onClick }: IProps): JSX.Element => (
  <button className={styles.container} onClick={onClick}>
    <VscTriangleUp className={classes("icon", { on })} />
  </button>
);
