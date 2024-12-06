import classNames from "classnames/bind.js";
import { type JSX } from "react";
import { Image } from "./Image.js";
import styles from "./Screenshot.module.scss";

const classes = classNames.bind(styles);

interface Props {
  alt: string;
  height: number;
  phoneSrc?: string;
  src: string;
  width: number;
}

export const Screenshot = ({
  alt,
  phoneSrc,
  src,
  ...props
}: Props): JSX.Element => (
  <>
    <Image
      {...props}
      alt={alt}
      className={classes("container", { desktop: !!phoneSrc })}
      src={src}
    />
    {phoneSrc && (
      <Image
        {...props}
        alt={alt}
        className={classes("container", "phone")}
        src={phoneSrc}
      />
    )}
  </>
);
