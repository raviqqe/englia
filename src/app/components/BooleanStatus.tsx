import { ReactNode } from "react";

interface Props {
  icon: ReactNode;
  children: ReactNode;
}

export const BooleanStatus = ({ icon, children }: Props): JSX.Element => (
  <div>
    {icon}
    {children}
  </div>
);
