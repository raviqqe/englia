import { type ReactNode } from "react";
import { Link } from "./Link.js";

interface IProps {
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: IProps): JSX.Element => (
  <Link target="_blank" {...props} />
);
