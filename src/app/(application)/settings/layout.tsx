"use client";

import { ReactNode } from "react";
import { ApplicationProvider } from "@/app/hooks";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>{children}</ApplicationProvider>
);
