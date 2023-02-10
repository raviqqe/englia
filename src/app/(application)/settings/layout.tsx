"use client";

import { ApplicationProvider } from "@/app/hooks";
import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>{children}</ApplicationProvider>
);
