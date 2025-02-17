import { useAsync } from "@raviqqe/react-hooks";
import { useNavigate } from "react-router";
import { useSettings } from "~/app/hooks/settings.js";

export const SubscriptionGuard = (): null => {
  const { loading, signedIn, subscribed } = useSettings();
  const navigate = useNavigate();

  useAsync(async () => {
    if (!loading.signedIn && !loading.subscribed && (!signedIn || subscribed)) {
      await navigate("/profile");
    }
  }, [signedIn, subscribed, loading.signedIn, loading.subscribed, navigate]);

  return null;
};
