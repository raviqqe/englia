"use client";

import { createContext, ReactNode, useContext, useEffect } from "react";
import { useAsyncRetry } from "react-use";
import useWindowFocus from "use-window-focus";
import { useApplication } from "./application";
import { useDarkMode } from "./dark-mode";

interface ISettings {
  darkMode: boolean | null;
  loading: {
    signedIn: boolean;
    subscribed: boolean;
    subscriptionAvailable: boolean;
  };
  setDarkMode: (on: boolean | null) => void;
  signedIn: boolean;
  subscribed: boolean;
  subscriptionAvailable: boolean;
  reload: () => void;
}

const initialSettings: ISettings = {
  darkMode: false,
  loading: {
    signedIn: false,
    subscribed: false,
    subscriptionAvailable: false,
  },
  reload: () => {
    // Do nothing.
  },
  setDarkMode: (_: boolean | null) => {
    // Do nothing.
  },
  signedIn: false,
  subscribed: false,
  subscriptionAvailable: false,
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
  }, [focused]);

  const [darkMode, setDarkMode] = useDarkMode();

  return (
    <Context.Provider
      value={{
        darkMode,
        loading: {
          signedIn: signInState.loading,
          subscribed: subscriptionState.loading,
          subscriptionAvailable: subscriptionAvailabilityState.loading,
        },
        reload,
        setDarkMode,
        signedIn: !!signInState.value,
        // Use a cached value to prevent flickering on some UI.
        subscribed: !!subscriptionState.value,
        subscriptionAvailable: !!subscriptionAvailabilityState.value,
      }}
    >
      {children}
    </Context.Provider>
  );
};
