import configuration from "@dictionary/application/configuration";
import classNames from "classnames";

interface Props {
  className?: string;
}

// TODO Use Teko.
export const ApplicationName = ({ className }: Props): JSX.Element => (
  <span className={classNames(className)}>{configuration.name}</span>
);
