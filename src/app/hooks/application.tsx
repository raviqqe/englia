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
  const [subscribed, setSubscribed] = useCookie("subscribed");

  useAsync(async () => {
    if (!value) {
      return;
    }

    const data = (await value.subscriptionChecker.check()).toString();

    if (subscribed !== data) {
      setSubscribed(data);
    }
  }, [value]);

  return (
    <ApplicationContext.Provider value={value ?? null}>
      {children}
    </ApplicationContext.Provider>
  );
};
