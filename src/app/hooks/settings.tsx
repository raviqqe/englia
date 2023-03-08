"use client";

import { authenticationController } from "@/entries/client/authentication-controller";
import { internalApiClient } from "@/entries/client/internal-api-client";
import { subscriptionAvailabilityChecker } from "@/entries/client/subscription-availability-checker";
import { subscriptionChecker } from "@/entries/client/subscription-checker";
import { createContext, type ReactNode, useContext, useEffect } from "react";
import { useAsyncRetry } from "react-use";
import useWindowFocus from "use-window-focus";
import { type Theme, useTheme } from "./theme";

interface ISettings {
  theme: Theme | null;
  loading: {
    signedIn: boolean;
    subscribed: boolean;
    subscriptionAvailable: boolean;
  };
  setTheme: (theme: Theme | null) => void;
  signedIn: boolean;
  subscribed: boolean;
  subscriptionAvailable: boolean;
  reload: () => void;
}

const initialSettings: ISettings = {
  loading: {
    signedIn: false,
    subscribed: false,
    subscriptionAvailable: false,
  },
  reload: () => {
    // Do nothing.
  },
  setTheme: (_: Theme | null) => {
    // Do nothing.
  },
  signedIn: false,
  subscribed: false,
  subscriptionAvailable: false,
  theme: null,
};

const Context = createContext(initialSettings);

export const useSettings = (): ISettings => useContext(Context);

interface IProps {
  children: ReactNode;
}

export const SettingsProvider = ({ children }: IProps): JSX.Element => {
  const signInState = useAsyncRetry(
    async () => authenticationController.isSignedIn(),
    []
  );
  const subscriptionAvailabilityState = useAsyncRetry(
    async () => subscriptionAvailabilityChecker.check(),
    []
  );
  const subscriptionState = useAsyncRetry(async () => {
    const signedIn = await authenticationController.isSignedIn();

    if (signedIn) {
      await internalApiClient.updateSubscriptionStatus();
    }

    return subscriptionChecker.check();
  }, []);

  const reload = () => {
    for (const state of [
      signInState,
      subscriptionState,
      subscriptionAvailabilityState,
    ]) {
      state.retry();
    }
  };

  const focused = useWindowFocus();
  useEffect(() => {
    if (focused) {
      reload();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focused]);

  const [theme, setTheme] = useTheme();

  return (
    <Context.Provider
      value={{
        loading: {
          signedIn: signInState.loading,
          subscribed: subscriptionState.loading,
          subscriptionAvailable: subscriptionAvailabilityState.loading,
        },
        reload,
        setTheme,
        signedIn: !!signInState.value,
        // Use a cached value to prevent flickering on some UI.
        subscribed: !!subscriptionState.value,
        subscriptionAvailable: !!subscriptionAvailabilityState.value,
        theme,
      }}
    >
      {children}
    </Context.Provider>
  );
};
