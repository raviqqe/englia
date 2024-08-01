import { useNavigate } from "@remix-run/react";
import { useEffect } from "react";
import { useSettings } from "~/app/hooks/settings.js";

export const SubscriptionGuard = (): null => {
  const { signedIn, subscribed, loading } = useSettings();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading.signedIn && !loading.subscribed && (!signedIn || subscribed)) {
      navigate("/profile");
    }
  }, [signedIn, subscribed, loading.signedIn, loading.subscribed, navigate]);

  return null;
};
