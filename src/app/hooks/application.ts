import { IClientApplication } from "@/index";
import { createContext, useContext } from "react";

export const ApplicationContext = createContext<IClientApplication | null>(
  null
);

export const useApplication = (): IClientApplication | null =>
  useContext(ApplicationContext);
