import { type JSX, type ReactNode } from "react";
import { Link } from "./Link.js";

interface Props {
  children?: ReactNode;
  className?: string;
  to: string;
}

export const ExternalLink = (props: Props): JSX.Element => (
  <Link target="_blank" {...props} />
);
