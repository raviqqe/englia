import { createContext, ReactNode, useContext } from "react";
import { useAsyncRetry } from "react-use";
import { useApplication } from "./application";

interface ISettings {
  signedIn: boolean | null;
  subscribed: boolean | null;
  subscriptionAvailable: boolean | null;
  reload: () => void;
}

const initialSettings: ISettings = {
  reload: () => {},
  signedIn: null,
  subscribed: null,
  subscriptionAvailable: null,
};

const Context = createContext(initialSettings);

export const useSettings = (): ISettings => useContext(Context);

interface IProps {
  children: ReactNode;
}

export const SettingsProvider = ({ children }: IProps): JSX.Element => {
  const application = useApplication();

  const { value, retry } = useAsyncRetry(async () => {
    if (!application) {
      return initialSettings;
    }

    const signedIn = await application.authenticationController.isSignedIn();
    const subscriptionAvailable =
      await application.subscriptionAvailabilityChecker.check();

    if (signedIn) {
      await application.internalApiClient.updateSubscriptionStatus();
    }

    const subscribed = await application.subscriptionChecker.check();

    return { signedIn, subscribed, subscriptionAvailable };
  }, [application]);

  return (
    <Context.Provider value={{ ...initialSettings, ...value, reload: retry }}>
      {children}
    </Context.Provider>
  );
};
