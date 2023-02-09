import classNames from "classnames/bind";
import styles from "./ExamplesButton.module.scss";
import { VscTriangleUp } from "react-icons/vsc";

const classes = classNames.bind(styles);

interface IProps {
  on: boolean;
  onClick: () => void;
}

export const ExamplesButton = ({ on, onClick }: IProps): JSX.Element => (
  <button className={styles.container} onClick={onClick}>
    <VscTriangleUp className={classes("icon", { on })} />
    examples
  </button>
);
