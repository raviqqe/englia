import type { JSX } from "react";

interface Props {
  className?: string;
  size: number;
}

export const ApplicationLogo = ({ className, size }: Props): JSX.Element => (
  <img
    alt="Logo"
    className={className}
    height={size}
    src="/icon.svg"
    width={size}
  />
);
