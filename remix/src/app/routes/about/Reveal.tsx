import { useIntersection } from "@raviqqe/react-hooks";
import classNames from "classnames/bind.js";
import { type JSX, type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
}

export const Reveal = ({ children, className }: Props): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);
  const intersection = useIntersection(ref);
  const [viewed, setViewed] = useState(false);

  useEffect(() => {
    setViewed((viewed) => viewed || !!intersection?.isIntersecting);
  }, [intersection]);

  return (
    <div
      className={classes(
        "root",
        // Content stays visible until we know that it is out of a viewport so
        // that it never depends on scripts to appear.
        { hidden: intersection && !intersection.isIntersecting && !viewed },
        className,
      )}
      ref={ref}
    >
      {children}
    </div>
  );
};
