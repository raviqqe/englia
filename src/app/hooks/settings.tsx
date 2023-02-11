import { createContext, ReactNode, useCallback, useContext } from "react";
import { useAsync, useSessionStorage } from "react-use";
import { useApplication } from "./application";

interface ISettings {
  signedIn: boolean | null;
  subscribed: boolean | null;
  subscriptionAvailable: boolean | null;
  reload: () => Promise<void>;
}

const Context = createContext<ISettings>({
  reload: () => Promise.resolve(),
  signedIn: null,
  subscribed: null,
  subscriptionAvailable: null,
});

export const useSettings = (): ISettings => useContext(Context);

const useBooleanSetting = (key: string) =>
  useSessionStorage<boolean | null>(key, null);

interface IProps {
  children: ReactNode;
}

export const SettingsProvider = ({ children }: IProps): JSX.Element => {
  const application = useApplication();

  const [signedIn, setSignedIn] = useBooleanSetting("signed-in");
  const [subscriptionAvailable, setSubscriptionAvailable] = useBooleanSetting(
    "subscription-available"
  );
  const [subscribed, setSubscribed] = useBooleanSetting("subscribed");

  const reload = useCallback(async () => {
    if (!application) {
      return;
    }

    setSubscriptionAvailable(
      await application.subscriptionAvailabilityChecker.check()
    );
    const signedIn = await application.authenticationController.isSignedIn();
    setSignedIn(signedIn);

    if (!signedIn) {
      return;
    }

    await application.internalApiClient.updateSubscriptionStatus();
    setSubscribed(await application.subscriptionChecker.check());
  }, [application, setSignedIn, setSubscribed, setSubscriptionAvailable]);

  useAsync(async () => {
    if ([signedIn, subscribed, subscriptionAvailable].includes(null)) {
      await reload();
    }
  }, [reload, signedIn, subscribed, subscriptionAvailable]);

  return (
    <Context.Provider
      value={{ reload, signedIn, subscribed, subscriptionAvailable }}
    >
      {children}
    </Context.Provider>
  );
};
