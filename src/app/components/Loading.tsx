import classNames from "classnames";
import { BiLoaderAlt } from "react-icons/bi";
import styles from "./Loading.module.scss";
import { Message } from "./Message";

interface IProps {
  className?: string;
}

export const Loading = ({ className }: IProps): JSX.Element => (
  <Message>
    <div className={classNames(styles.container, className)}>
      <span className={styles.icon}>
        <BiLoaderAlt />
      </span>
      Loading...
    </div>
  </Message>
);
