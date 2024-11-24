import { useNavigate } from "react-router";
import { useEffect } from "react";
import { useSettings } from "~/app/hooks/settings.js";

export const SubscriptionGuard = (): null => {
  const { loading, signedIn, subscribed } = useSettings();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading.signedIn && !loading.subscribed && (!signedIn || subscribed)) {
      navigate("/profile");
    }
  }, [signedIn, subscribed, loading.signedIn, loading.subscribed, navigate]);

  return null;
};
