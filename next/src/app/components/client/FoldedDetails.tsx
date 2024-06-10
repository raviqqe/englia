"use client";

import { useEffect, useState } from "react";
import { useMedia } from "react-use";

const laptopWidth = 1366;

interface Props {
  className?: string;
  children: React.ReactNode;
}

export const FoldedDetails = ({ className, children }: Props): JSX.Element => {
  const narrow = useMedia(`(max-width: ${laptopWidth}px)`);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!narrow);
  }, [narrow]);

  return (
    <details
      className={className}
      onClick={(event) => {
        event.preventDefault();
        setOpen(!open);
      }}
      open={open}
    >
      {children}
    </details>
  );
};
