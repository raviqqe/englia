import { createContext, ReactNode, useContext, useEffect } from "react";
import { useAsyncRetry } from "react-use";
import { AsyncState } from "react-use/lib/useAsyncFn";
import useWindowFocus from "use-window-focus";
import { useApplication } from "./application";

interface ISettings {
  loading: {
    signedIn: boolean;
    subscribed: boolean;
    subscriptionAvailable: boolean;
  };
  signedIn: boolean | null;
  subscribed: boolean | null;
  subscriptionAvailable: boolean | null;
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
  signedIn: null,
  subscribed: null,
  subscriptionAvailable: null,
};

const Context = createContext(initialSettings);

export const useSettings = (): ISettings => useContext(Context);

interface IProps {
  children: ReactNode;
}

const getBooleanState = (state: AsyncState<boolean>): boolean | null =>
  state.loading ? null : state.value ?? null;

const getCachedBooleanState = (state: AsyncState<boolean>): boolean | null =>
  state.value ?? null;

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

  return (
    <Context.Provider
      value={{
        loading: {
          signedIn: signInState.loading,
          subscribed: subscriptionState.loading,
          subscriptionAvailable: subscriptionAvailabilityState.loading,
        },
        reload,
        signedIn: getBooleanState(signInState),
        // Use a cached value to prevent flickering on some UI.
        subscribed: getCachedBooleanState(subscriptionState),
        subscriptionAvailable: getBooleanState(subscriptionAvailabilityState),
      }}
    >
      {children}
    </Context.Provider>
  );
};
