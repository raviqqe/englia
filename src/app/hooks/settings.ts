import { useSessionStorage } from "react-use";
import { useApplication } from "./application";

interface ISettings {
  signedIn: boolean | null;
  subscribed: boolean | null;
  reload: (() => void) | null;
}

export const useSettigs = (): ISettings => {
  const application = useApplication();

  const [signedIn, setSignedIn] = useSessionStorage<boolean | null>(
    "signed-in",
    null
  );
  const [subscribed, setSubscribed] = useSessionStorage<boolean | null>(
    "subscribed",
    null
  );

  return {
    signedIn,
    subscribed,
    reload: application
      ? async () => {
          const signedIn =
            await application.authenticationController.isSignedIn();

          setSignedIn(signedIn);

          if (!signedIn) {
            return;
          }

          await application.internalApiClient.updateSubscriptionStatus();

          setSubscribed(await application.subscriptionChecker.check());
        }
      : null,
  };
};
