import { useAsyncRetry } from "@raviqqe/react-hooks";
import { defaultImport } from "default-import";
import { createContext, type JSX, type ReactNode, use, useEffect } from "react";
import defaultUseWindowFocus from "use-window-focus";
import { authenticationController } from "~/main/client/authentication-controller.js";
import { purchaseController } from "~/main/client/purchase-controller.js";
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
    async () => {
      const signedIn = await authenticationController.isSignedIn();

      return signedIn && (await purchaseController.isAvailable());
    },
    [],
  );
  const subscriptionState = useAsyncRetry(async () => {
    const signedIn = await authenticationController.isSignedIn();

    return signedIn && (await purchaseController.isSubscriptionPurchased());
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
