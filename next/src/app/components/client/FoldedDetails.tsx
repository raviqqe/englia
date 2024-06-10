"use client";

import { useMedia } from "react-use";

const laptopWidth = 1366;

interface Props {
  className?: string;
  children: React.ReactNode;
}

export const FoldedDetails = ({ className, children }: Props): JSX.Element => {
  const narrow = useMedia(`(max-width: ${laptopWidth}px)`);

  return (
    <details className={className} open={!narrow}>
      {children}
    </details>
  );
};
