import { useAsyncRetry } from "react-use";
import { useApplication } from "./application";

interface ISettings {
  signedIn: boolean | null;
  subscribed: boolean | null;
  loading: boolean;
  reload: () => void;
}

export const useSettigs = (): ISettings => {
  const application = useApplication();
  const signInState = useAsyncRetry(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const subscriptionState = useAsyncRetry(async () => {
    if (signInState.value) {
      await application?.internalApiClient.updateSubscriptionStatus();
    }
  }, [application, signInState.value]);

  return {
    signedIn: signInState.value ?? null,
    subscribed: subscriptionState.value ?? null,
    loading: signInState.loading || subscriptionState.loading,
    reload: () => {
      signInState.retry();
      subscriptionState.retry();
    },
  };
};
