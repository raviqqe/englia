import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <ApplicationContainer>{children}</ApplicationContainer>
);
