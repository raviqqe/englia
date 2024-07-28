import "@fontsource-variable/teko";
import * as configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import styles from "./ApplicationName.module.scss";

interface Props {
  className?: string;
}

export const ApplicationName = ({ className }: Props): JSX.Element => (
  <span className={classNames(styles.container, className)}>
    {configuration.name}
  </span>
);
