import { createContext, useContext } from "react";
import { useAsync } from "react-use";
import { IClientApplication, initializeClientApplication } from "@/index";

export const ApplicationContext = createContext<IClientApplication | null>(
  null
);

export const useApplication = (): IClientApplication | null =>
  useContext(ApplicationContext);

export const useApplicationInitialization = (): IClientApplication | null => {
  const { value } = useAsync(initializeClientApplication, []);

  return value ?? null;
};
