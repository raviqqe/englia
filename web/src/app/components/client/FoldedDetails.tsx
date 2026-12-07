import { useMediaQuery } from "@mantine/hooks";
import { type JSX, useEffect, useState } from "react";

const laptopWidth = 1366;

interface Props {
  children: React.ReactNode;
  className?: string;
  summary: React.ReactNode;
}

export const FoldedDetails = ({
  children,
  className,
  summary,
}: Props): JSX.Element => {
  const narrow = useMediaQuery(`(max-width: ${laptopWidth}px)`, false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!narrow);
  }, [narrow]);

  // https://github.com/facebook/react/issues/15486
  return (
    <details className={className} open={!narrow || open}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: Fix this. */}
      <summary
        onClick={(event) => {
          event.preventDefault();
          setOpen(!open);
        }}
      >
        {summary}
      </summary>
      {children}
    </details>
  );
};
