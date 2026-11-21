import type { JSX, ReactNode } from "react";
import { Link } from "react-router";

interface Props {
  anchor: string;
  children: ReactNode;
  className?: string;
}

// We replace a history entry because a back navigation that only drops a
// fragment would reload page data without scrolling the page back.
export const AnchorLink = ({ anchor, ...props }: Props): JSX.Element => (
  <Link replace to={`#${anchor}`} {...props} />
);
