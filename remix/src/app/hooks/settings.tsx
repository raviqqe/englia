import { useAsyncRetry } from "@raviqqe/react-hooks";
import { defaultImport } from "default-import";
import {
  createContext,
  type JSX,
  type ReactNode,
  use,
  useCallback,
  useEffect,
} from "react";
import defaultUseWindowFocus from "use-window-focus";
import { authenticationController } from "~/main/client/authentication-controller.js";
import { paymentApiClient } from "~/main/client/payment-api-client.js";
import { subscriptionAvailabilityChecker } from "~/main/client/subscription-availability-checker.js";
import { subscriptionChecker } from "~/main/client/subscription-checker.js";
import { type Theme, useTheme } from "./theme.js";

const useWindowFocus = defaultImport(defaultUseWindowFocus);

interface Settings {
  loading: {
    signedIn: boolean;
    subscribed: boolean;
    subscriptionAvailable: boolean;
  };
  reload: () => void;
  setTheme: (theme: Theme | null) => void;
  signedIn: boolean;
  subscribed: boolean;
  subscriptionAvailable: boolean;
  theme: Theme | null;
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
    () => authenticationController.isSignedIn(),
    [],
  );
  const subscriptionAvailabilityState = useAsyncRetry(
    () => subscriptionAvailabilityChecker.check(),
    [],
  );
  const subscriptionState = useAsyncRetry(async () => {
    const signedIn = await authenticationController.isSignedIn();

    if (signedIn) {
      await paymentApiClient.updateSubscriptionStatus();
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
  // biome-ignore lint/correctness/useExhaustiveDependencies: The reload function does not change.
  useEffect(() => {
    if (focused) {
      reload();
    }
  }, [focused]);

  const [theme, setTheme] = useTheme();

  return (
    <Context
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
    </Context>
  );
};
