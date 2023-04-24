import { type ReactNode, memo } from "react";

interface Props {
  children: ReactNode;
}

// eslint-disable-next-line react/jsx-no-useless-fragment
export const Memo = memo(({ children }: Props): JSX.Element => <>{children}</>);
Memo.displayName = "Memo";
