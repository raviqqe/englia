"use client";

import { createContext, ReactNode, useContext } from "react";
import { useAsync, useCookie } from "react-use";
import { IClientApplication, initializeClientApplication } from "@/client";

const ApplicationContext = createContext<IClientApplication | null>(null);

export const useApplication = (): IClientApplication | null =>
  useContext(ApplicationContext);

interface IProps {
  children: ReactNode;
}

export const ApplicationProvider = ({ children }: IProps): JSX.Element => {
  const { value } = useAsync(initializeClientApplication, []);
  const [, setSubscribed] = useCookie("subscribed");

  useAsync(async () => {
    if (value) {
      setSubscribed((await value.subscriptionChecker.check()).toString(), {
        sameSite: "strict",
        secure: true,
      });
    }
  }, [value]);

  return (
    <ApplicationContext.Provider value={value ?? null}>
      {children}
    </ApplicationContext.Provider>
  );
};
