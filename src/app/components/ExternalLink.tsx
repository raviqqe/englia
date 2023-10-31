import { type ReactNode } from "react";
import { Link } from "./Link.jsx";

interface Props {
  className?: string;
  href: string;
  children?: ReactNode;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link target="_blank" {...props} />
);
