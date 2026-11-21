import type { JSX, ReactNode } from "react";

interface Props {
  anchor: string;
  children: ReactNode;
  className?: string;
}

// We replace a history entry because a back navigation that only drops a
// fragment would reload page data without scrolling the page back.
export const AnchorLink = ({
  anchor,
  children,
  className,
}: Props): JSX.Element => (
  <a
    className={className}
    href={`#${anchor}`}
    onClick={(event) => {
      if (
        event.button ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      event.preventDefault();
      window.location.replace(`#${anchor}`);
    }}
  >
    {children}
  </a>
);
