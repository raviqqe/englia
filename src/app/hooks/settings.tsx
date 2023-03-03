"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useCallback,
} from "react";
import { useAsyncRetry } from "react-use";
import useWindowFocus from "use-window-focus";
import { useApplication } from "./application";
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
  const application = useApplication();

  const signInState = useAsyncRetry(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const subscriptionAvailabilityState = useAsyncRetry(
    async () => application?.subscriptionAvailabilityChecker.check(),
    [application]
  );
  const subscriptionState = useAsyncRetry(async () => {
    if (!application) {
      return undefined;
    }

    const signedIn = await application.authenticationController.isSignedIn();

    if (signedIn) {
      await application.internalApiClient.updateSubscriptionStatus();
    }

    return application.subscriptionChecker.check();
  }, [application]);

  const reload = useCallback(() => {
    for (const state of [
      signInState,
      subscriptionState,
      subscriptionAvailabilityState,
    ]) {
      state.retry();
    }
  }, [
    signInState.retry,
    subscriptionState.retry,
    subscriptionAvailabilityState.retry,
  ]);

  const focused = useWindowFocus();
  useEffect(() => {
    if (focused) {
      reload();
    }
  }, [focused, reload]);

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
