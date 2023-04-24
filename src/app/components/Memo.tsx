import { ReactNode, memo } from "react";

interface Props {
  children: ReactNode;
}

export const Memo = memo(({ children }: Props): JSX.Element => <>{children}</>);
Memo.displayName = "Memo";
