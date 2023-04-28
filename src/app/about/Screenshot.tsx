import classNames from "classnames/bind";
import { Image } from "../components";
import styles from "./Screenshot.module.scss";

const classes = classNames.bind(styles);

interface Props {
  alt: string;
  src: string;
  phoneSrc?: string;
  width: number;
  height: number;
}

export const Screenshot = ({
  alt,
  src,
  phoneSrc,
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
