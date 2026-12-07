import "@fontsource-variable/montserrat";
import classNames from "classnames/bind.js";
import type { JSX, ReactNode } from "react";
import styles from "./Headline.module.scss";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
  primary?: boolean;
}

export const Headline = ({
  children,
  className,
  primary,
}: Props): JSX.Element => {
  const Component = primary ? "h1" : "h2";

  return (
    <Component className={classes("root", { primary }, className)}>
      {children}
    </Component>
  );
};
