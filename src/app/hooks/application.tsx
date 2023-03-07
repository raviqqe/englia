"use client";

import { createContext, type ReactNode, useContext } from "react";
import { useAsync } from "react-use";
import {
  type IClientApplication,
  initializeClientApplication,
} from "@/entries/client";

const ApplicationContext = createContext<IClientApplication | null>(null);

export const useApplication = (): IClientApplication | null =>
  useContext(ApplicationContext);

interface IProps {
  children: ReactNode;
}

export const ApplicationProvider = ({ children }: IProps): JSX.Element => {
  const { value } = useAsync(initializeClientApplication, []);

  return (
    <ApplicationContext.Provider value={value ?? null}>
      {children}
    </ApplicationContext.Provider>
  );
};
