"use client";

import { defaultImport } from "default-import";
import { createContext, type ReactNode, use, useEffect } from "react";
import { useAsyncRetry } from "react-use";
import defaultUseWindowFocus from "use-window-focus";
import { type Theme, useTheme } from "./theme.js";
import { authenticationController } from "@/main/client/authentication-controller.js";
import { paymentApiClient } from "@/main/client/payment-api-client.js";
import { subscriptionAvailabilityChecker } from "@/main/client/subscription-availability-checker.js";
import { subscriptionChecker } from "@/main/client/subscription-checker.js";

const useWindowFocus = defaultImport(defaultUseWindowFocus);

interface Settings {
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

const initialSettings: Settings = {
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

export const useSettings = (): Settings => use(Context);

interface Props {
  children: ReactNode;
}

export const SettingsProvider = ({ children }: Props): JSX.Element => {
  const signInState = useAsyncRetry(
    async () => authenticationController.isSignedIn(),
    [],
  );
  const subscriptionAvailabilityState = useAsyncRetry(
    async () => subscriptionAvailabilityChecker.check(),
    [],
  );
  const subscriptionState = useAsyncRetry(async () => {
    const signedIn = await authenticationController.isSignedIn();

    // eslint-disable-next-line no-console
    console.log({ signedIn });

    if (signedIn) {
      try {
        await paymentApiClient.updateSubscriptionStatus();
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error);
      }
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
